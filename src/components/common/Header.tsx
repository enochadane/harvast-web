/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { signOut } from 'next-auth/react';

import Searchbar from '@components/common/Searchbar';
import { useProfileContext } from '@/context/ProfileContext';
import PrimaryButton from './PrimaryButton';
import { useLeadsContext } from '@/context/LeadsContext';

type HeaderProps = {
  onOpen: () => void;
};

const Header = ({ onOpen }: HeaderProps) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const { firstName, lastName, imageURL } = useProfileContext();
  const { filters, setFilters } = useLeadsContext();

  return (
    <header className="flex justify-between items-center min-w-[400px] border-b border-gray-light px-5 md:px-10 xl:px-16 space-x-4 lg:space-x-0 h-20">
      <button className="flex lg:hidden w-7" onClick={() => onOpen()}>
        <img src="/images/icons/menu-burger.png" alt="menu icon" height={24} />
      </button>

      <div className="flex">
        <div className="flex items-center space-x-4 w-full">
          <Searchbar filters={filters} setFilters={setFilters} />
        </div>
      </div>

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
        >
          <Image
            src={imageURL ? imageURL : ''}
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
                  onClick={() => {
                    signOut();
                  }}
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
