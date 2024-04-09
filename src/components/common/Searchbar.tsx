/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';

const Searchbar = () => {
  const [searchText, setSearchText] = useState('');

  const handleSearchTextChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const handleKeyDown = (e: any) => {
    // if (e.key === 'Enter') {
    // }
  };

  return (
    <div className="flex items-center justify-start w-full">
      <div className="flex items-center justify-start space-x-2 rounded-full border w-full bg-misty-gray px-2 py-2 focus:outline-none">
        <img
          src="/images/icons/magnifying-glass.png"
          alt="search icon"
          height={20}
        />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent focus:outline-none w-full"
          defaultValue={searchText}
          onKeyDown={handleKeyDown}
          onChange={handleSearchTextChange}
        />
      </div>
    </div>
  );
};

export default Searchbar;
