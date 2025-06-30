/* eslint-disable @next/next/no-img-element */
'use client';

import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import Image from 'next/image';
import { SlOptionsVertical } from 'react-icons/sl';

import styles from './Scrollbar.module.css';
import { ICustomer } from '@/types/leads';
import { IFilter } from '@/types/filter';

const tableHeaders = [
  { name: 'Name', sortBy: 'firstName', className: 'w-48' },
  { name: 'Email', sortBy: '', className: 'w-64' },
  { name: 'Phone', sortBy: '', className: 'w-32' },
  { name: 'Temperature', sortBy: '', className: 'w-32' },
  { name: 'Address', sortBy: '', className: 'w-64' },
];

type TableProps = {
  customers: ICustomer[];
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<any>>;
};

const Table = ({ customers, filters, setFilters }: TableProps) => {
  const [sortBy, setSortBy] = useState<string>('');
  const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');

  useEffect(() => {
    setFilters({ ...filters, page: 0, sortBy, sort });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setFilters, sortBy, sort]);

  const toggleSort = () => {
    setSort(sort === 'ASC' ? 'DESC' : 'ASC');
  };

  const sortLeads = (column: string) => {
    if (sortBy === column) {
      toggleSort();
    } else {
      setSortBy(column);
      setSort('ASC');
    }
  };

  return (
    <div className={`overflow-x-auto ${styles['scroll-container']}`}>
      <table className="border-collapse w-full table-fixed">
        <thead>
          <tr className="bg-gray-lightest border border-gray-light">
            {tableHeaders.map((tableHeader, index) => (
              <th key={index} className={`py-2 px-4 ${tableHeader.className}`}>
                <button
                  className="flex items-center"
                  onClick={() => {
                    sortLeads(tableHeader.sortBy);
                  }}
                >
                  <span className="text-sm text-gray-dark font-normal">
                    {tableHeader.name}
                  </span>
                  <div className="ml-1">
                    <img
                      src="/images/icons/caret-double-vertical.png"
                      alt="Up and Down Arrow"
                      height={12}
                    />
                  </div>
                </button>
              </th>
            ))}
            <th className="py-2 px-4 text-sm text-gray-dark font-normal w-24">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {customers?.map((customer, index) => (
            <tr key={index} className="w-full border-b border-gray-100">
              <td className="py-3 px-4 w-[250px]">
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    className="form-checkbox h-4 w-4 mt-1 flex-shrink-0"
                  />
                  <div className="flex-shrink-0 w-6">
                    <Image
                      src="https://placehold.co/800@2x.png"
                      alt="User Profile"
                      width={24}
                      height={24}
                      className="rounded-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      className="text-sm text-ellipsis overflow-hidden line-clamp-2 cursor-help"
                      title={`${customer.client.firstName} ${customer.client.lastName}`}
                    >
                      {`${customer.client.firstName} ${customer.client.lastName}`}
                    </div>
                  </div>
                </div>
              </td>
              <td className="py-3 px-4 w-[250px]">
                <div className="text-sm font-medium underline text-ellipsis overflow-hidden whitespace-nowrap">
                  {customer.client.email}
                </div>
              </td>
              <td className="py-3 px-4 w-[150px]">
                <div className="text-sm text-gray-dark text-ellipsis overflow-hidden whitespace-nowrap">
                  {customer.client.phone}
                </div>
              </td>
              <td className="py-3 px-4 w-32">
                {customer.locations?.map((location, locIndex) => (
                  <span
                    key={locIndex}
                    className={`text-xs font-medium py-1 px-2 capitalize
                      ${location.leadTemperature === 'hot' ? 'bg-lavender-light text-purple-dark' : ''} 
                      ${location.leadTemperature === 'cold' ? 'bg-blue-lightest text-blue-medium' : ''}
                      ${location.leadTemperature === 'warm' ? 'bg-orange-lightest text-yellow-medium' : ''}`}
                  >
                    {location.leadTemperature}
                  </span>
                ))}
              </td>
              <td className="py-3 px-4 w-64">
                {(() => {
                  try {
                    if (!customer.client.address) return '';
                    const parsed = JSON.parse(customer.client.address);
                    return Array.isArray(parsed) && parsed.length > 0
                      ? parsed[0]?.address || ''
                      : '';
                  } catch (e) {
                    console.error('Error parsing address:', e);
                    return '';
                  }
                })()}
              </td>
              <td className="py-3 px-4 text-sm text-gray-dark w-64">
                {customer.locations?.map((location, locIndex) => (
                  <div key={locIndex}>{location.address}</div>
                ))}
              </td>
              <td className="py-3 px-4 w-24">
                <div className="flex justify-center">
                  <SlOptionsVertical fill="black" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
