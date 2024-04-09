/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import Image from 'next/image';

import Searchbar from '@components/common/Searchbar';
const Header = () => {
  return (
    <header className="flex justify-between items-center border-b bg-white px-5 md:px-10 xl:px-16 h-20">
      <div className="flex space-x-4 w-full lg:w-auto">
        <div className="flex items-center space-x-4 w-full">
          <Searchbar />
        </div>
      </div>

      <div className="hidden lg:flex">
        <div className="flex space-x-10 justify-evenly items-center">
          <div className="flex space-x-2">
            <img
              src="/images/icons/question.png"
              alt="question icon"
              // height={15}
            />
            <p className="text-sm text-gray-dark font-medium">Help Center</p>
          </div>
          <div className="flex items-center space-x-5">
            <Image
              src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250"
              alt="User Profile"
              width={35}
              height={35}
              className="rounded-full"
            />
            <div className="flex items-center">
              <p className="text-sm font-medium">Brian F.</p>
            </div>
            <div>
              <img
                src="/images/icons/down-arrow.png"
                alt="dropdown icon"
                height={20}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
