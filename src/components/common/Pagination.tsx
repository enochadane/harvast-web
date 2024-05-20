/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { MdOutlineNavigateBefore, MdOutlineNavigateNext } from 'react-icons/md';

import { useClientsContext } from '@/context/ClientsContext';

const Pagination = () => {
  const {
    filters,
    setFilters,
    customersCount: clientsCount,
  } = useClientsContext();
  const remainingCustomers = clientsCount - filters.page * filters.pageSize;

  const handleNextPage = async () => {
    if (remainingCustomers > 0) {
      setFilters({ ...filters, page: filters.page + 1 });
    }
  };

  const handlePrevPage = async () => {
    if (filters.page > 0) {
      setFilters({ ...filters, page: filters.page - 1 });
    }
  };

  return (
    <div className="flex justify-around items-center py-10">
      <button
        className={`rounded-full p-1 cursor-pointer ${filters.page === 0 ? 'bg-gray-400' : 'bg-black'}`}
        onClick={handlePrevPage}
        disabled={filters.page === 0}
      >
        <MdOutlineNavigateBefore color="white" size={24} />
      </button>
      <button
        className={`rounded-full p-1 cursor-pointer ${remainingCustomers <= 0 ? 'bg-gray-400' : 'bg-black'}`}
        onClick={handleNextPage}
        disabled={remainingCustomers <= 0}
      >
        <MdOutlineNavigateNext color="white" size={24} />
      </button>
    </div>
  );
};

export default Pagination;
