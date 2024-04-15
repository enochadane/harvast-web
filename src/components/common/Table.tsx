/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Image from 'next/image';
import { SlOptionsVertical } from 'react-icons/sl';

import styles from './Scrollbar.module.css';

const data = [
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '123-456-7890',
    temperature: 'Warm',
    address: '123 Street Name, City',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '987-654-3210',
    temperature: 'Hot',
    address: '456 Avenue Road, Town',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'Michael Johnson',
    email: 'michael.johnson@example.com',
    phone: '555-555-5555',
    temperature: 'Warm',
    address: '789 Boulevard, Village',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'Emily Brown',
    email: 'emily.brown@example.com',
    phone: '777-777-7777',
    temperature: 'Hot',
    address: '1010 Lane, Hamlet',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'William Wilson',
    email: 'william.wilson@example.com',
    phone: '222-222-2222',
    temperature: 'Warm',
    address: '1313 Drive, Manor',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'Sarah Taylor',
    email: 'sarah.taylor@example.com',
    phone: '999-999-9999',
    temperature: 'Warm',
    address: '1515 Court, Township',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'David Martinez',
    email: 'david.martinez@example.com',
    phone: '333-333-3333',
    temperature: 'Cold',
    address: '1717 Alley, Settlement',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'Jessica Anderson',
    email: 'jessica.anderson@example.com',
    phone: '444-444-4444',
    temperature: 'Warm',
    address: '1919 Road, Colony',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'Christopher Thomas',
    email: 'christopher.thomas@example.com',
    phone: '666-666-6666',
    temperature: 'Cold',
    address: '2121 Street, District',
  },
  {
    imageURL: 'https://via.placeholder.com/150',
    name: 'Amanda Lee',
    email: 'amanda.lee@example.com',
    phone: '888-888-8888',
    temperature: 'Warm',
    address: '2323 Avenue, Municipality',
  },
];

const tableHeaders = ['Name', 'Email', 'Phone', 'Temperature', 'Address'];

const Table = () => {
  return (
    <div className={`overflow-x-auto ${styles['scroll-container']}`}>
      <table className="table-auto border-collapse w-full">
        <thead>
          <tr className="bg-gray-lightest border border-gray-light">
            {tableHeaders.map((tableHeader, index) => (
              <th key={index} className="py-2 px-4">
                <div className="flex items-center">
                  <span className="text-sm text-gray-dark font-normal">
                    {tableHeader}
                  </span>
                  <div className="ml-1">
                    <img
                      src="/images/icons/caret-double-vertical.png"
                      alt="Up and Down Arrow"
                      height={12}
                    />
                  </div>
                </div>
              </th>
            ))}
            <th className="py-2 px-4 text-sm text-gray-dark font-normal">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td className="flex items-center min-w-[280px] space-x-5 py-3 px-4">
                <input type="checkbox" className="form-checkbox h-4 w-4" />
                <Image
                  src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250"
                  alt="User Profile"
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <span className="text-sm">{row.name}</span>
              </td>
              <td className="py-3 px-4 text-sm font-medium underline">
                {row.email}
              </td>
              <td className="py-3 px-4 text-sm text-gray-dark">{row.phone}</td>
              <td className="py-3 px-4">
                <span
                  className={`text-xs font-medium py-1 px-2 
                    ${row.temperature === 'Hot' ? 'bg-lavender-light text-purple-dark' : ''} 
                    ${row.temperature === 'Cold' ? 'bg-blue-lightest text-blue-medium' : ''}
                    ${row.temperature === 'Warm' ? 'bg-orange-lightest text-yellow-medium' : ''}`}
                >
                  {row.temperature}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-gray-dark">
                {row.address}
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
