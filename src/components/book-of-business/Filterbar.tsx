'use client';

import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { BsDownload } from 'react-icons/bs';
import Papa from 'papaparse';

import Searchbar from '@components/common/Searchbar';
import PrimaryButton from '@components/common/PrimaryButton';
import { useFilterContext } from '@/context/FilterContext';
import { ICustomer } from '@/types/leads';
import { sortOptions } from '@/utils/sortOptions';
import { Option } from '@/types/clients';
import { IFilter } from '@/types/filter';

type FilterbarProps = {
  customers: ICustomer[];
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<any>>;
};

const Filterbar = ({ customers, filters, setFilters }: FilterbarProps) => {
  const [toggleSortBy, setToggleSortBy] = useState<boolean>(false);
  const [csvData, setCsvData] = useState('');
  const { activeFilter, setActiveFilter } = useFilterContext();

  const handleSortByClick = () => {
    setToggleSortBy(!toggleSortBy);
  };

  const handleOptionClick = (option: Option) => {
    setFilters({ ...filters, page: 0, sortBy: option.value, sort: 'ASC' });
    setToggleSortBy(false);
  };

  const handleTabClick = (filter_id: string) => {
    setActiveFilter(filter_id);
  };

  const navItems = [
    { id: 'all_contacts', title: 'All Contacts' },
    { id: 'leads', title: 'Leads' },
    { id: 'prospects', title: 'Prospects' },
    { id: 'clients', title: 'Clients' },
  ];

  useEffect(() => {
    const generateCSV = () => {
      if (!customers) {
        return;
      }

      const filteredCustomers = customers.map((customer) => {
        const { firstName, lastName, email, phone } = customer.client;
        return { firstName, lastName, email, phone };
      });

      const csv = Papa.unparse(filteredCustomers);
      setCsvData(csv);
    };

    generateCSV();
  }, [customers]);

  const downloadCSV = () => {
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'contacts.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col lg:flex-row justify-between space-y-5 lg:space-y-0 pl-8 pr-8 lg:pr-16 py-7">
      <nav className="flex">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleTabClick(item.id)}
            className={`flex items-center py-2 px-4 text-xs lg:text-sm font-medium rounded-full ${activeFilter === item.id ? 'bg-gray-lighter text-black' : 'text-gray-dark'}`}
          >
            {item.title}
          </button>
        ))}
      </nav>

      <div className="flex space-x-5">
        <div>
          <Searchbar filters={filters} setFilters={setFilters} />
        </div>

        <div className="flex space-x-5">
          <div>
            <PrimaryButton
              label="Sort By"
              imageSrc="/images/icons/funnel-simple.png"
              className="bg-white border border-black rounded-md py-2 text-sm font-medium"
              onClick={handleSortByClick}
            />
            {toggleSortBy && (
              <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
                <div className="py-1">
                  {sortOptions.map((option, index) => (
                    <button
                      key={index}
                      className="flex justify-start w-[80%] mx-2 px-4 py-2 text-sm hover:bg-gray-lighter"
                      onClick={() => {
                        handleOptionClick(option);
                      }}
                    >
                      {option.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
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

        <button className="flex items-center" onClick={downloadCSV}>
          <BsDownload size={20} />
        </button>
      </div>
    </div>
  );
};

export default Filterbar;
