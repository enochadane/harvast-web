/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useRef, useState } from 'react';

import Filterbar from '@/components/book-of-business/Filterbar';
import Titlebar from '@/components/book-of-business/Titlebar';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import Table from '@/components/common/Table';
import Pagination from '@/components/common/Pagination';
import ImportContacts from '@components/book-of-business/ImportContacts';
import { useClientsContext } from '@/context/ClientsContext';
import { useFilterContext } from '@/context/FilterContext';
import { ICustomer } from '@/types/leads';
import { useContactsContext } from '@/context/ContactsContext';
import { useLeadsContext } from '@/context/LeadsContext';
import { useProspectsContext } from '@/context/ProspectsContext';

const BookOfBusinessComponent = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [openContactsPopup, setOpenContactsPopup] = useState(false);
  const [customers, setCustomers] = useState<ICustomer[]>([]);

  const {
    customers: clients,
    filters: clientsFilters,
    setFilters: setClientsFilters,
    customersCount: clientsCount,
  } = useClientsContext();

  const {
    customers: contacts,
    filters: contactsFilters,
    setFilters: setContactsFilters,
    customersCount: contactsCount,
  } = useContactsContext();

  const {
    customers: leads,
    filters: leadsFilters,
    setFilters: setLeadsFilters,
    customersCount: leadsCount,
  } = useLeadsContext();

  const {
    customers: prospects,
    filters: prospectsFilters,
    setFilters: setProspectsFilters,
    customersCount: prospectsCount,
  } = useProspectsContext();

  const { activeFilter } = useFilterContext();

  const customersCountRef = useRef(contactsCount);
  const customersFiltersRef = useRef(contactsFilters);
  const setCustomersFiltersRef = useRef(setContactsFilters);

  useEffect(() => {
    if (activeFilter === 'all_contacts') {
      setCustomers(contacts);
      customersCountRef.current = contactsCount;
      customersFiltersRef.current = contactsFilters;
      setCustomersFiltersRef.current = setContactsFilters;
    } else if (activeFilter === 'leads') {
      setCustomers(leads);
      customersCountRef.current = leadsCount;
      customersFiltersRef.current = leadsFilters;
      setCustomersFiltersRef.current = setLeadsFilters;
    } else if (activeFilter === 'prospects') {
      setCustomers(prospects);
      customersCountRef.current = prospectsCount;
      customersFiltersRef.current = prospectsFilters;
      setCustomersFiltersRef.current = setProspectsFilters;
    } else if (activeFilter === 'clients') {
      setCustomers(clients);
      customersCountRef.current = clientsCount;
      customersFiltersRef.current = clientsFilters;
      setCustomersFiltersRef.current = setClientsFilters;
    }
  }, [
    activeFilter,
    clients,
    clientsCount,
    clientsFilters,
    contacts,
    contactsCount,
    contactsFilters,
    leads,
    leadsCount,
    leadsFilters,
    prospects,
    prospectsCount,
    prospectsFilters,
    setClientsFilters,
    setContactsFilters,
    setLeadsFilters,
    setProspectsFilters,
  ]);

  const navItems = [
    { title: 'Home', icon: '/images/icons/chart-pie.png', route: '/' },
    {
      title: 'Notifications',
      icon: '/images/icons/bell.png',
    },
    { title: 'Notes', icon: '/images/icons/note-blank.png' },
    {
      title: 'Tasks',
      icon: '/images/icons/clipboard-text.png',
    },
    {
      title: 'Calendars',
      icon: '/images/icons/calendar.png',
    },
  ];

  const databaseItems = [
    { title: 'Analytics', icon: '/images/icons/chart-line-up.png' },
    {
      title: 'Contacts',
      icon: '/images/icons/address-book.png',
    },
  ];

  const handleOpenSidebar = () => {
    setOpenSidebar(true);
  };

  const handleCloseSidebar = () => {
    setOpenSidebar(false);
  };

  const handleContactsPopup = (open: boolean) => {
    setOpenContactsPopup(open);
  };

  return (
    <div className="flex h-full">
      {openContactsPopup && (
        <ImportContacts onContactsPopup={handleContactsPopup} />
      )}
      {openSidebar && (
        <div className="absolute inset-0 z-20 bg-gray-light bg-opacity-70 lg:static">
          <Sidebar navItems={navItems} databaseItems={databaseItems} />
          <button
            className="absolute top-0 right-0 m-8"
            onClick={handleCloseSidebar}
          >
            <img src="/images/icons/close.png" alt="close icon" height={24} />
          </button>
        </div>
      )}
      <div className="hidden lg:flex">
        <Sidebar navItems={navItems} databaseItems={databaseItems} />
      </div>
      <div className="w-full overflow-x-hidden">
        <Header onOpen={handleOpenSidebar} />
        <div>
          <Titlebar
            onContactsPopup={handleContactsPopup}
            filters={customersFiltersRef.current}
            setFilters={setCustomersFiltersRef.current}
          />
          <Filterbar />
          <div className="px-8">
            <Table
              customers={customers}
              filters={customersFiltersRef.current}
              setFilters={setCustomersFiltersRef.current}
            />
          </div>
          <Pagination
            filters={customersFiltersRef.current}
            setFilters={setCustomersFiltersRef.current}
            totalCount={customersCountRef.current}
          />
        </div>
      </div>
    </div>
  );
};

export default BookOfBusinessComponent;
