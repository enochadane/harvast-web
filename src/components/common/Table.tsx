/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { SlOptionsVertical } from 'react-icons/sl';

import styles from './Scrollbar.module.css';
import { LeadOrClientContact } from '@/types/leads';
import { useClientsContext } from '@/context/ClientsContext';

const tableHeaders = [
  { name: 'Name', sortBy: 'client_firstName' },
  { name: 'Email', sortBy: 'client_email' },
  { name: 'Phone', sortBy: 'client_phone' },
  { name: 'Temperature', sortBy: 'location_temperature' },
  { name: 'Address', sortBy: 'location_address1' },
];

type TableProps = {
  leads: LeadOrClientContact[];
};

const Table = ({ leads }: TableProps) => {
  const [sortBy, setSortBy] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const { setFilters } = useClientsContext();

  useEffect(() => {
    setFilters({ page: 0, sortBy, sortOrder });
  }, [setFilters, sortBy, sortOrder]);

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
  };

  const sortLeads = (column: string) => {
    if (sortBy === column) {
      toggleSortOrder();
    } else {
      setSortBy(column);
      setSortOrder('ASC');
    }
  };

  return (
    <div className={`overflow-x-auto ${styles['scroll-container']}`}>
      <table className="table-auto border-collapse w-full">
        <thead>
          <tr className="bg-gray-lightest border border-gray-light">
            {tableHeaders.map((tableHeader, index) => (
              <th key={index} className="py-2 px-4">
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
            <th className="py-2 px-4 text-sm text-gray-dark font-normal">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {leads?.map((lead, index) => (
            <tr key={index}>
              <td className="flex items-center min-w-[280px] space-x-5 py-3 px-4">
                <input type="checkbox" className="form-checkbox h-4 w-4" />
                <Image
                  src="https://placehold.co/800@2x.png"
                  alt="User Profile"
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <span className="text-sm">{`${lead.client.firstName} ${lead.client.lastName}`}</span>
              </td>
              <td className="py-3 px-4 text-sm font-medium underline">
                {lead.client.email}
              </td>
              <td className="py-3 px-4 text-sm text-gray-dark">
                {lead.client.phone}
              </td>
              <td className="py-3 px-4">
                <span
                  className={`text-xs font-medium py-1 px-2 capitalize
                    ${lead.location?.leadTemperature === 'hot' ? 'bg-lavender-light text-purple-dark' : ''} 
                    ${lead.location?.leadTemperature === 'cold' ? 'bg-blue-lightest text-blue-medium' : ''}
                    ${lead.location?.leadTemperature === 'warm' ? 'bg-orange-lightest text-yellow-medium' : ''}`}
                >
                  {lead.location?.leadTemperature}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-gray-dark">
                {lead.location?.address1}
              </td>
              <td className="py-3 px-4 flex justify-center">
                <SlOptionsVertical fill="black" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
