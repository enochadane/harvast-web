'use client';

import React, { useEffect, useState } from 'react';

import { BsDownload } from 'react-icons/bs';
import Papa from 'papaparse';

import Searchbar from '@components/common/Searchbar';
import { useFilterContext } from '@/context/FilterContext';
import { useClientsContext } from '@/context/ClientsContext';

const Filterbar = () => {
  const [csvData, setCsvData] = useState('');
  const { activeFilter, setActiveFilter } = useFilterContext();
  const { customers: clients } = useClientsContext();

  const handleItemClick = (filter_id: string) => {
    console.log(filter_id, 'filter id');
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
      if (!clients) {
        return;
      }

      const filteredClients = clients.map((client) => {
        const { firstName, lastName, email, phone } = client.client;
        return { firstName, lastName, email, phone };
      });

      const csv = Papa.unparse(filteredClients);
      setCsvData(csv);
    };

    generateCSV();
  }, [clients]);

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
            onClick={() => handleItemClick(item.id)}
            className={`flex items-center py-2 px-4 text-xs lg:text-sm font-medium rounded-full ${activeFilter === item.id ? 'bg-gray-lighter text-black' : 'text-gray-dark'}`}
          >
            {item.title}
          </button>
        ))}
      </nav>

      <div className="flex space-x-5">
        <div>
          <Searchbar />
        </div>

        <button className="flex items-center" onClick={downloadCSV}>
          <BsDownload size={20} />
        </button>
      </div>
    </div>
  );
};

export default Filterbar;
