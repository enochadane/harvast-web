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
});

export const ProfileContextWrapper = (props: any) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();

  const sharedState: IProfileContextProps = {
    firstName,
    lastName,
    imageURL,
    loading,
    setFirstName,
    setLastName,
    setImageURL,
    setLoading,
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.id_token && session.uuid) {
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

          if (response.ok) {
            const data = await response.json();

            const agent = data.agent;
            setFirstName(agent.firstName);
            setLastName(agent.lastName);
            setImageURL(agent.avatarUrl);
          } else {
            signOut();
            NextAuthSignOut();
            router.push('/auth');
          }
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
        signOut();
        NextAuthSignOut();
        router.push('/auth');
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
