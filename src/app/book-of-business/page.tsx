import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import React from 'react';

const BookOfBusiness = () => {
  return (
    <div className="flex h-full">
      <div className="w-1/6">
        <Sidebar />
      </div>
      <div className="w-5/6">
        <Header />
        <div></div>
      </div>
    </div>
  );
};

export default BookOfBusiness;
