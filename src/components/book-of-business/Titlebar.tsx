/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';
import PrimaryButton from '@components/common/PrimaryButton';
import { useClientsContext } from '@/context/ClientsContext';

type TitlebarProps = {
  // eslint-disable-next-line no-unused-vars
  onContactsPopup: (open: boolean) => void;
};

type Option = {
  text: string;
  value: string;
};

const Titlebar = ({ onContactsPopup }: TitlebarProps) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [toggleSortBy, setToggleSortBy] = useState<boolean>(false);
  const { setFilters } = useClientsContext();

  const handleItemClick = (index: number) => {
    setActiveIndex(index);
  };

  const handleSortByClick = () => {
    setToggleSortBy(!toggleSortBy);
  };

  const handleOptionClick = (option: Option) => {
    setFilters({ page: 0, sortBy: option.value, sortOrder: 'ASC' });
    setToggleSortBy(false);
  };

  const navItems = [
    { title: 'List', icon: '/images/icons/list.png' },
    {
      title: 'Kanban',
      icon: '/images/icons/kanban.png',
    },
    { title: 'Table', icon: '/images/icons/table.png' },
    {
      title: 'Grid',
      icon: '/images/icons/squares-four.png',
    },
  ];

  const sortOptions = [
    { text: 'First Name', value: 'client_firstName' },
    { text: 'Last Name', value: 'client_lastName' },
    { text: 'Email', value: 'client_email' },
    { text: 'Phone', value: 'client_phone' },
    { text: 'Address', value: 'location_address1' },
  ];

  return (
    <div className="flex flex-col xl-2xl:flex-row justify-between xl-2xl:border-b space-y-5 xl-2xl:space-y-0 py-5 xl-2xl:py-0 xl-2xl:px-8">
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-8 border-b xl-2xl:border-none px-8 xl-2xl:px-0">
        <div className="flex items-center">
          <h1 className="text-2xl font-medium">Book of Business</h1>
        </div>
        <nav className="flex">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleItemClick(index)}
              className={`flex items-center py-7 px-4 text-sm font-medium ${activeIndex === index ? 'border-b-2 border-black text-black' : 'text-gray-dark'}`}
            >
              <img src={item.icon} alt={item.title} className="h-5 mr-2" />
              {item.title}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center sm:space-x-5 space-y-5 sm:space-y-0 px-8 xl-2xl:px-0">
        <div className="flex space-x-5">
          <div>
            <PrimaryButton
              label="Sort By"
              imageSrc="/images/icons/funnel-simple.png"
              className="bg-white border border-black rounded-md py-2 text-sm font-medium"
              onClick={handleSortByClick}
            />
            {toggleSortBy && (
              <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
                <div className="py-1">
                  {sortOptions.map((option, index) => (
                    <button
                      key={index}
                      className="flex justify-start w-[80%] mx-2 px-4 py-2 text-sm hover:bg-gray-lighter"
                      onClick={() => {
                        handleOptionClick(option);
                      }}
                    >
                      {option.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div>
            <PrimaryButton
              label="Filter"
              imageSrc="/images/icons/funnel.png"
              className="bg-white border border-black rounded-md py-2 text-sm font-medium"
              onClick={() => {}}
            />
          </div>
        </div>

        <div className="hidden xl-2xl:flex w-2 h-9 border-r-2"></div>

        <div>
          <PrimaryButton
            label="Add Contact"
            imageSrc="/images/icons/plus.png"
            className="rounded-md py-2 text-sm text-white font-medium"
            onClick={() => onContactsPopup(true)}
          />
        </div>
      </div>
    </div>
  );
};

export default Titlebar;
