'use client';

import React from 'react';

import Table from '@components/common/Table';
import Searchbar from '@components/common/Searchbar';
import PrimaryButton from '@components/common/PrimaryButton';

const Leads = () => {
  return (
    <div className="p-8 mx-8 space-y-5 border border-gray-light rounded-[8px]">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-5">
          <h2 className="text-xl font-semibold">Leads</h2>
          <Searchbar />
        </div>
        <div className="flex space-x-5">
          <div>
            <PrimaryButton
              label="Sort By"
              imageSrc="/images/icons/funnel-simple.png"
              className="bg-white border border-black rounded-md py-2 text-sm font-medium"
              onClick={() => {}}
            />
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
      </div>
      <Table />
    </div>
  );
};

export default Leads;
