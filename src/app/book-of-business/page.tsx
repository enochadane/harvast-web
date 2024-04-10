import React from 'react';

import Filterbar from '@/components/book-of-business/Filterbar';
import Titlebar from '@/components/book-of-business/Titlebar';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import Table from '@/components/book-of-business/Table';
import Pagination from '@/components/common/Pagination';

const BookOfBusiness = () => {
  return (
    <div className="flex h-full">
      <div className="w-1/6">
        <Sidebar />
      </div>
      <div className="w-5/6">
        <Header />
        <div>
          <Titlebar />
          <Filterbar />
          <Table />
          <Pagination />
        </div>
      </div>
    </div>
  );
};

export default BookOfBusiness;
