/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';

import { usePagination } from '@/hooks/usePagination';

const Pagination = () => {
  const [paginationData, setPaginationData] = useState({
    totalItems: 100,
    itemsPerPage: 10,
    currentPage: 0,
  });

  const calculateDisplayMessage = (
    currentPage: number,
    totalItems: number,
    itemsPerPage: number
  ) => {
    const startIndex = (currentPage - 1) * itemsPerPage + 1;
    let endIndex = currentPage * itemsPerPage;
    endIndex = endIndex > totalItems ? totalItems : endIndex;
    return { startIndex, endIndex };
  };

  const handlePageChange = (pageNumber: any) => {
    setPaginationData({
      ...paginationData,
      currentPage: pageNumber - 1,
    });
  };

  const paginationRange = usePagination({
    currentPage: paginationData.currentPage,
    itemsPerPage: paginationData.itemsPerPage,
    siblingCount: 1,
    totalItems: paginationData.totalItems,
  });

  return (
    <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 px-10 xl:px-16 py-10">
      {paginationRange && (
        <div className="flex items-center space-x-2">
          <p className="text-xs font-medium">Show</p>
          <div className="flex items-center justify-start w-16">
            <div className="flex items-center px-2 py-1 space-x-2 border border-black rounded-[4px] w-full focus:outline-none">
              <input
                type="text"
                placeholder="Search"
                className="text-sm font-medium outline-none w-full"
                defaultValue={paginationData.itemsPerPage}
              />
              <img src="/images/icons/check-circle.png" alt="icon" />
            </div>
          </div>
          <p className="text-xs font-medium">Row</p>
        </div>
      )}
      <div className="flex justify-center w-full space-x-2 text-base font-semibold text-gray-500">
        <button className="bg-custom-gray px-1 rounded-[4px]">
          <img src="/images/icons/check-circle-gray.png" alt="Check circle" />
        </button>

        {paginationRange?.map((pageNumber) => (
          <button
            key={pageNumber !== '...' ? pageNumber : Math.random() * 10}
            onClick={() => handlePageChange(pageNumber)}
            disabled={
              paginationData.currentPage + 1 === pageNumber ||
              pageNumber === '...'
            }
            className={`px-2 py-1 text-xs font-medium text-black cursor-pointer ${
              paginationData.currentPage + 1 === pageNumber
                ? 'bg-black text-white rounded-[4px]'
                : ''
            }`}
          >
            {pageNumber}
          </button>
        ))}

        <button className="bg-gray-lighter px-1 rounded-[4px]">
          <img src="/images/icons/check-circle.png" alt="Check circle" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
