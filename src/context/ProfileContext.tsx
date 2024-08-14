/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { signOut } from 'aws-amplify/auth';
import { signOut as NextAuthSignOut } from 'next-auth/react';

import { IProfileContextProps } from '@/types/profile';

export const ProfileContext = createContext<IProfileContextProps>({
  firstName: '',
  setFirstName: () => {},
  lastName: '',
  setLastName: () => {},
  imageURL: '',
  setImageURL: () => {},
  loading: true,
  setLoading: () => {},
  subscriptionError: null,
  setSubscriptionError: () => {},
});

export const ProfileContextWrapper = (props: any) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [loading, setLoading] = useState(true);
  const [subscriptionError, setSubscriptionError] = useState<string | null>(
    null
  );
  const { data: session } = useSession();
  const router = useRouter();

  const fetchUserData = async (session: any) => {
    const response = await fetch(
      `${process.env.BACKEND_URL}/agent/${session?.uuid}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: session?.id_token as string,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch user data');
    }

    return response.json();
  };

  const fetchSubscriptionData = async (phoneNumber: string, session: any) => {
    const params = new URLSearchParams({
      phone: phoneNumber,
    });
    const response = await fetch(
      `${process.env.BACKEND_URL}/subscriptions?${params.toString()}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: session.id_token as string,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch subscription data');
    }

    return response.json();
  };

  const handleSignOut = (router: any, delay: number = 0) => {
    setTimeout(() => {
      signOut();
      NextAuthSignOut();
      router.push('/auth');
    }, delay);
  };

  const sharedState: IProfileContextProps = {
    firstName,
    lastName,
    imageURL,
    loading,
    subscriptionError,
    setFirstName,
    setLastName,
    setImageURL,
    setLoading,
    setSubscriptionError,
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.id_token && session.uuid) {
          const userData = await fetchUserData(session);
          const agent = userData.agent;

          console.log(agent, 'agent');

          setFirstName(agent.firstName);
          setLastName(agent.lastName);
          setImageURL(agent.avatarUrl);

          const subscriptionData = await fetchSubscriptionData(
            agent.phone,
            session
          );
          console.log(
            subscriptionData,
            subscriptionData.subscription.paymentStatus,
            'subscription data'
          );
          if (subscriptionData.subscription.paymentStatus !== 'paid') {
            setSubscriptionError(
              'Please subscribe to continue using the service.'
            );
            throw new Error('Subscription not paid');
          }
        }
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch data:', error);
        if (((error as Error)?.message as string) === 'Subscription not paid') {
          handleSignOut(router, 5000);
        } else {
          handleSignOut(router);
        }
      }
    };

    fetchData();
  }, [session?.id_token, session?.uuid]);

  return (
    <ProfileContext.Provider value={sharedState}>
      {props.children}
    </ProfileContext.Provider>
  );
};

export const useProfileContext = () => {
  return useContext(ProfileContext);
};
