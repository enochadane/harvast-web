/* eslint-disable @next/next/no-img-element */
'use client';

import { IFilter } from '@/types/filter';
import React, { Dispatch, SetStateAction, useState } from 'react';

type SearchbarProps = {
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<any>>;
};

const Searchbar = ({ filters, setFilters }: SearchbarProps) => {
  const [searchText, setSearchText] = useState('');

  const handleSearchTextChange = (e: any) => {
    setSearchText(e.target.value);
    setFilters({ ...filters, page: 0, search: e.target.value });
  };

  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      setFilters({ ...filters, page: 0, search: searchText });
    }
  };

  return (
    <div className="flex items-center justify-start w-full">
      <div className="flex items-center justify-start space-x-2 rounded-md border w-full bg-misty-gray px-2 py-2 focus:outline-none">
        <img
          src="/images/icons/magnifying-glass.png"
          alt="search icon"
          height={20}
        />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent focus:outline-none w-full text-sm"
          defaultValue={searchText}
          onKeyDown={handleKeyDown}
          onChange={handleSearchTextChange}
        />
        <img src="/images/icons/rect.png" alt="icon" />
        <div className="bg-gray-lighter px-1.5">
          <p className="text-base leading-5 text-gray-dark font-medium">F</p>
        </div>
      </div>
    </div>
  );
};

export default Searchbar;
