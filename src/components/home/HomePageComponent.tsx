/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';

import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import Leads from '@/components/home/Leads';
import Stats from '@/components/home/Stats';
import Titlebar from '@/components/home/Titlebar';
import LeadGenerationStats from '@/components/home/LeadGenerationStats';

const HomePageComponent = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const navItems = [{ title: 'Home', icon: '/images/icons/chart-pie.png' }];

  const databaseItems = [
    { title: 'Statistics', icon: '/images/icons/chart-line-up.png' },
    {
      title: 'Book of Business',
      icon: '/images/icons/address-book.png',
      route: '/book-of-business',
    },
  ];

  const handleOpenSidebar = () => {
    setOpenSidebar(true);
  };

  const handleCloseSidebar = () => {
    setOpenSidebar(false);
  };

  return (
    <main className="flex min-h-screen relative">
      {openSidebar && (
        <div className="absolute inset-0 z-20 bg-gray-light bg-opacity-70 lg:static">
          <Sidebar navItems={navItems} databaseItems={databaseItems} />
          <button
            className="absolute top-0 right-0 m-8"
            onClick={handleCloseSidebar}
          >
            <img src="/images/icons/close.png" alt="menu icon" height={24} />
          </button>
        </div>
      )}
      <div className="hidden lg:flex">
        <Sidebar
          onClose={handleCloseSidebar}
          navItems={navItems}
          databaseItems={databaseItems}
        />
      </div>
      <div className="w-full overflow-x-hidden">
        <Header onOpen={handleOpenSidebar} />
        <div className="pb-10">
          <Titlebar />
          <Stats />
          <LeadGenerationStats />
          <Leads />
        </div>
      </div>
    </main>
  );
};

export default HomePageComponent;
