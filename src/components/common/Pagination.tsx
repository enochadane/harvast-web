/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { MdOutlineNavigateBefore, MdOutlineNavigateNext } from 'react-icons/md';

import { useLeadsContext } from '@/context/LeadsContext';

const pageSize = 100;

const Pagination = () => {
  const { paginationData, setPaginationData, leadsCount } = useLeadsContext();

  const handleNextPage = async () => {
    if (leadsCount > pageSize) {
      setPaginationData({ page: paginationData.page + 1 });
    }
  };

  const handlePrevPage = async () => {
    if (paginationData.page > 0) {
      setPaginationData({ page: paginationData.page - 1 });
    }
  };

  return (
    <div className="flex justify-around items-center py-10">
      <button
        className={`rounded-full p-1 cursor-pointer ${paginationData.page === 0 ? 'bg-gray-400' : 'bg-black'}`}
        onClick={handlePrevPage}
        disabled={paginationData.page === 0}
      >
        <MdOutlineNavigateBefore color="white" size={24} />
      </button>
      <button
        className={`rounded-full p-1 cursor-pointer ${leadsCount < pageSize ? 'bg-gray-400' : 'bg-black'}`}
        onClick={handleNextPage}
        disabled={leadsCount < pageSize}
      >
        <MdOutlineNavigateNext color="white" size={24} />
      </button>
    </div>
  );
};

export default Pagination;
