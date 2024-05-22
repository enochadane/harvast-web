'use client';

import React, { useEffect, useRef, useState } from 'react';

import { BsDownload } from 'react-icons/bs';
import Papa from 'papaparse';

import Searchbar from '@components/common/Searchbar';
import { useFilterContext } from '@/context/FilterContext';
import { useClientsContext } from '@/context/ClientsContext';
import { useContactsContext } from '@/context/ContactsContext';
import { useLeadsContext } from '@/context/LeadsContext';
import { useProspectsContext } from '@/context/ProspectsContext';
import { ICustomer } from '@/types/leads';

const Filterbar = () => {
  const [csvData, setCsvData] = useState('');
  const [customers, setCustomers] = useState<ICustomer[]>([]);
  const { activeFilter, setActiveFilter } = useFilterContext();

  const {
    customers: contacts,
    filters: contactsFilters,
    setFilters: setContactsFilters,
  } = useContactsContext();

  const {
    customers: clients,
    filters: clientsFilters,
    setFilters: setClientsFilters,
  } = useClientsContext();

  const {
    customers: leads,
    filters: leadsFilters,
    setFilters: setLeadsFilters,
  } = useLeadsContext();

  const {
    customers: prospects,
    filters: prospectsFilters,
    setFilters: setProspectsFilters,
  } = useProspectsContext();

  const searchFilterRef = useRef(contactsFilters);
  const setSearchFilters = useRef(setContactsFilters);

  const handleItemClick = (filter_id: string) => {
    setActiveFilter(filter_id);
    if (filter_id === navItems[0].id) {
      setCustomers(contacts);
      searchFilterRef.current = contactsFilters;
      setSearchFilters.current = setContactsFilters;
    } else if (filter_id === navItems[1].id) {
      setCustomers(leads);
      searchFilterRef.current = leadsFilters;
      setSearchFilters.current = setLeadsFilters;
    } else if (filter_id === navItems[2].id) {
      setCustomers(prospects);
      searchFilterRef.current = prospectsFilters;
      setSearchFilters.current = setProspectsFilters;
    } else if (filter_id === navItems[3].id) {
      setCustomers(clients);
      searchFilterRef.current = clientsFilters;
      setSearchFilters.current = setClientsFilters;
    }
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
            onClick={() => handleItemClick(item.id)}
            className={`flex items-center py-2 px-4 text-xs lg:text-sm font-medium rounded-full ${activeFilter === item.id ? 'bg-gray-lighter text-black' : 'text-gray-dark'}`}
          >
            {item.title}
          </button>
        ))}
      </nav>

      <div className="flex space-x-5">
        <div>
          <Searchbar
            filters={searchFilterRef.current}
            setFilters={setSearchFilters.current}
          />
        </div>

        <button className="flex items-center" onClick={downloadCSV}>
          <BsDownload size={20} />
        </button>
      </div>
    </div>
  );
};

export default Filterbar;
