'use client';

import React, { useState } from 'react';
import Searchbar from '../common/Searchbar';
import { useFilterContext } from '@/context/FilterContext';

const Filterbar = () => {
  const { activeFilterIndex, setActiveFilterIndex } = useFilterContext();

  const handleItemClick = (index: number) => {
    setActiveFilterIndex(index);
  };

  const navItems = [
    { title: 'All Contacts' },
    { title: 'Leads' },
    { title: 'Prospects' },
    { title: 'Clients' },
  ];

  return (
    <div className="flex flex-col lg:flex-row justify-between space-y-5 lg:space-y-0 pl-8 pr-8 lg:pr-16 py-7">
      <nav className="flex">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleItemClick(index)}
            className={`flex items-center py-2 px-4 text-xs lg:text-sm font-medium rounded-full ${activeFilterIndex === index ? 'bg-gray-lighter text-black' : 'text-gray-dark'}`}
          >
            {item.title}
          </button>
        ))}
      </nav>

      <div>
        <Searchbar />
      </div>
    </div>
  );
};

export default Filterbar;
