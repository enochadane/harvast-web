/* eslint-disable @next/next/no-img-element */
'use client';

import React, { Dispatch, SetStateAction } from 'react';
import { MdOutlineNavigateBefore, MdOutlineNavigateNext } from 'react-icons/md';
import { IFilter } from '@/types/filter';

type PaginationProps = {
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<any>>;
  totalCount: number;
  topRef: React.RefObject<HTMLDivElement>;
};

const Pagination = ({
  filters,
  setFilters,
  totalCount,
  topRef,
}: PaginationProps) => {
  let remainingCustomers = 0;
  if (filters) {
    remainingCustomers = totalCount - filters.page * filters.pageSize;
  }

  const handleNextPage = async () => {
    if (remainingCustomers > 0) {
      setFilters({ ...filters, page: filters.page + 1 });
      topRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrevPage = async () => {
    if (filters.page > 0) {
      setFilters({ ...filters, page: filters.page - 1 });
      topRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex justify-around items-center py-10">
      <button
        className={`rounded-full p-1 cursor-pointer ${filters?.page === 0 ? 'hidden' : 'bg-black'}`}
        onClick={handlePrevPage}
        disabled={filters?.page === 0}
      >
        <MdOutlineNavigateBefore color="white" size={24} />
      </button>
      <button
        className={`rounded-full p-1 cursor-pointer ${remainingCustomers <= filters.pageSize ? 'hidden' : 'bg-black'}`}
        onClick={handleNextPage}
        disabled={remainingCustomers <= 0}
      >
        <MdOutlineNavigateNext color="white" size={24} />
      </button>
    </div>
  );
};

export default Pagination;
