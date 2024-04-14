import React from 'react';

import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import Leads from '@/components/home/Leads';
import Stats from '@/components/home/Stats';
import Titlebar from '@/components/home/Titlebar';
import LeadGenerationStats from '@/components/home/LeadGenerationStats';

const HomePageComponent = () => {
  const navItems = [{ title: 'Home', icon: '/images/icons/chart-pie.png' }];

  const databaseItems = [
    { title: 'Statistics', icon: '/images/icons/chart-line-up.png' },
    {
      title: 'Book of Business',
      icon: '/images/icons/address-book.png',
      route: '/book-of-business',
    },
  ];

  return (
    <main className="flex min-h-screen">
      <div className="w-1/6">
        <Sidebar navItems={navItems} databaseItems={databaseItems} />
      </div>
      <div className="w-5/6">
        <Header />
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
