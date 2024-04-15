/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import Image from 'next/image';

import Searchbar from '@components/common/Searchbar';

type HeaderProps = {
  onOpen: () => void;
};

const Header = ({ onOpen }: HeaderProps) => {
  return (
    <header className="flex justify-between items-center min-w-[400px] border-b border-gray-light px-5 md:px-10 xl:px-16 space-x-4 lg:space-x-0 h-20">
      <button className="flex lg:hidden w-7" onClick={() => onOpen()}>
        <img src="/images/icons/menu-burger.png" alt="menu icon" height={24} />
      </button>

      <div className="flex">
        <div className="flex items-center space-x-4 w-full">
          <Searchbar />
        </div>
      </div>

      <div className="flex justify-evenly items-center">
        <div className="hidden md:flex space-x-2 mr-8">
          <img src="/images/icons/question.png" alt="question icon" />
          <p className="text-sm text-gray-dark font-medium">Help Center</p>
        </div>
        <div className="flex items-center space-x-3 cursor-pointer">
          <Image
            src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250"
            alt="User Profile"
            width={35}
            height={35}
            className="rounded-full"
          />
          <div className="hidden md:flex items-center">
            <p className="text-sm font-medium">Brian F.</p>
          </div>
          <div className="w-7">
            <img
              src="/images/icons/down-arrow.png"
              alt="dropdown icon"
              height={20}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
