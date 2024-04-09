/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';

const Sidebar = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleItemClick = (index: number) => {
    setActiveIndex(index);
  };

  const navItems = [
    { title: 'Home', icon: '/images/icons/chart-pie.png' },
    {
      title: 'Notifications',
      icon: '/images/icons/bell.png',
    },
    { title: 'Notes', icon: '/images/icons/note-blank.png' },
    {
      title: 'Tasks',
      icon: '/images/icons/clipboard-text.png',
    },
    {
      title: 'Calendars',
      icon: '/images/icons/calendar.png',
    },
  ];

  const databaseItems = [
    { title: 'Analytics', icon: '/images/icons/chart-line-up.png' },
    {
      title: 'Contacts',
      icon: '/images/icons/address-book.png',
    },
  ];

  const settingItems = [
    { title: 'Integrations', icon: '/images/icons/squares-four.png' },
    {
      title: 'Settings',
      icon: '/images/icons/gear.png',
    },
  ];

  return (
    <div className="flex flex-col bg-white border-r border-gray-light h-full">
      <div className="flex items-center justify-center h-20 border-b border-gray-light">
        <img src="/images/logo.png" alt="Logo" className="h-8" />
      </div>
      <nav className="flex flex-col py-5 px-3">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleItemClick(index)}
            className={`flex items-center py-2 px-4 text-base font-medium rounded-lg ${activeIndex === index ? 'bg-gray-lighter text-black' : 'text-gray-dark'}`}
          >
            <img src={item.icon} alt={item.title} className="h-5 mr-2" />
            {item.title}
          </button>
        ))}
      </nav>

      <div className="space-y-2 px-3 py-5 border-t border-gray-light text-gray-dark">
        <h3 className="text-xs font-medium px-4">DATABASE</h3>
        <nav className="flex flex-col flex-grow">
          {databaseItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center py-2 px-4 text-base font-medium rounded-lg text-[15px]"
            >
              <img src={item.icon} alt={item.title} className="h-5 mr-2" />
              {item.title}
            </button>
          ))}
        </nav>
      </div>

      <div className="space-y-2 px-3 py-5 border-t border-gray-light text-gray-dark">
        <nav className="flex flex-col flex-grow">
          {settingItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center py-2 px-4 text-base font-medium rounded-lg text-[15px]"
            >
              <img src={item.icon} alt={item.title} className="h-5 mr-2" />
              {item.title}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
