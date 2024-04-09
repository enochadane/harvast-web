'use client';

import React from 'react';
import Image from 'next/image';

import Searchbar from '@components/common/Searchbar';
const Header = () => {
  return (
    <header className="flex justify-between items-center border-b bg-white px-5 md:px-10 xl:px-16 py-5">
      <div className="flex space-x-4 w-full lg:w-auto">
        <div className="flex items-center space-x-4 w-full">
          <Searchbar />
        </div>
      </div>

      <div className="hidden lg:flex">
        <div className="flex space-x-5 justify-evenly items-center">
          <div className="relative"></div>
          <div className="flex">
            <Image
              src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250"
              alt="User Profile"
              width={35}
              height={35}
              className="rounded-full"
            />
            <div className="flex items-center"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
