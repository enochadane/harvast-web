/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { signOut as NextAuthSignOut } from 'next-auth/react';
import { Amplify } from 'aws-amplify';
import { signOut } from 'aws-amplify/auth';

import { useProfileContext } from '@/context/ProfileContext';
import PrimaryButton from './PrimaryButton';

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID!,
      userPoolClientId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID!,
    },
  },
});

type HeaderProps = {
  onOpen: () => void;
};

const Header = ({ onOpen }: HeaderProps) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const { firstName, lastName, imageURL } = useProfileContext();

  const profileRef = useRef<HTMLDivElement>(null);

  const handleSignOut = async () => {
    try {
      await signOut();
      await NextAuthSignOut();
    } catch (error) {
      console.log('Error on user signout: ', error);
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      profileRef.current &&
      !profileRef.current.contains(event.target as Node)
    ) {
      setOpenDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="flex justify-between items-center min-w-[400px] border-b border-gray-light px-5 md:px-10 xl:px-16 space-x-4 lg:space-x-0 h-20">
      <button className="flex lg:hidden w-7" onClick={() => onOpen()}>
        <img src="/images/icons/menu-burger.png" alt="menu icon" height={24} />
      </button>

      <div className="flex"></div>

      <div className="flex justify-evenly items-center">
        <div className="hidden md:flex space-x-2 mr-8">
          <img src="/images/icons/question.png" alt="question icon" />
          <p className="text-sm text-gray-dark font-medium">Help Center</p>
        </div>
        <div
          className="flex items-center space-x-3 cursor-pointer relative"
          onClick={() => {
            setOpenDropdown(!openDropdown);
          }}
          ref={profileRef}
        >
          <Image
            src={imageURL ? imageURL : 'https://placehold.co/800@2x.png'}
            alt="User Profile"
            width={35}
            height={35}
            className="rounded-full"
          />
          <div className="hidden md:flex items-center">
            <p className="text-sm font-medium">{`${firstName} ${lastName}`}</p>
          </div>
          <div className="w-7">
            <img
              src="/images/icons/down-arrow.png"
              alt="dropdown icon"
              height={20}
            />
          </div>
          {openDropdown && (
            <div className="absolute flex justify-center bg-custom-gray w-48 top-10 right-0 py-5 border rounded-lg">
              <div>
                <PrimaryButton
                  label="Sign out"
                  onClick={handleSignOut}
                  className="text-white py-2 px-3"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
