'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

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
            `https://app.dev-api.qanvass.net/dev/agent/${session?.uuid}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                Authorization: session?.id_token as string,
              },
            }
          );

          const data = await response.json();

          const agent = data.agent;
          setFirstName(agent.firstName);
          setLastName(agent.lastName);
          setImageURL(agent.avatarUrl);
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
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
