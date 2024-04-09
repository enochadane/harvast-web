'use client';

import React, { useState } from 'react';
import Searchbar from '../common/Searchbar';

const Filterbar = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleItemClick = (index: number) => {
    setActiveIndex(index);
  };

  const navItems = [
    { title: 'All Contacts' },
    {
      title: 'Leads',
    },
    { title: 'Prospects' },
    {
      title: 'Clients',
    },
  ];

  return (
    <div className="flex justify-between pl-8 pr-16 py-7">
      <nav className="flex">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleItemClick(index)}
            className={`flex items-center py-2 px-4 text-sm font-medium rounded-full ${activeIndex === index ? 'bg-gray-lighter text-black' : 'text-gray-dark'}`}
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
