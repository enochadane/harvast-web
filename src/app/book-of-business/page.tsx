import React from 'react';

import Filterbar from '@/components/book-of-business/Filterbar';
import Titlebar from '@/components/book-of-business/Titlebar';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import Table from '@/components/common/Table';
import Pagination from '@/components/common/Pagination';

const BookOfBusiness = () => {
  const navItems = [
    { title: 'Home', icon: '/images/icons/chart-pie.png', route: '/' },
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

  return (
    <div className="flex h-full">
      <div className="w-1/6">
        <Sidebar navItems={navItems} databaseItems={databaseItems} />
      </div>
      <div className="w-5/6">
        <Header />
        <div>
          <Titlebar />
          <Filterbar />
          <div className="px-8">
            <Table />
          </div>
          <Pagination />
        </div>
      </div>
    </div>
  );
};

export default BookOfBusiness;
