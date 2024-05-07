/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';

import Filterbar from '@/components/book-of-business/Filterbar';
import Titlebar from '@/components/book-of-business/Titlebar';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import Table from '@/components/common/Table';
import Pagination from '@/components/common/Pagination';
import { useLeadsContext } from '@/context/LeadsContext';
import ImportContacts from '@components/book-of-business/ImportContacts';
import { useClientsContext } from '@/context/ClientsContext';
import { filterLeads, mergeLeadsAndClients } from '@/utils/filterLeads';
import { useFilterContext } from '@/context/FilterContext';
import { LeadOrClientContact } from '@/types/leads';

const BookOfBusinessComponent = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [openContactsPopup, setOpenContactsPopup] = useState(false);
  const { leads: unfilteredLeads } = useLeadsContext();
  const { clients } = useClientsContext();
  const { activeFilterIndex } = useFilterContext();

  let leads: LeadOrClientContact[] = [];

  if (activeFilterIndex === 0) {
    leads = mergeLeadsAndClients(unfilteredLeads, clients);
  } else if (activeFilterIndex === 1) {
    leads = unfilteredLeads;
  } else if (activeFilterIndex === 2) {
    leads = filterLeads(unfilteredLeads, 'prospects');
  } else if (activeFilterIndex === 3) {
    leads = filterLeads(unfilteredLeads, 'clients');
    console.log(leads, 'leads');
  }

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
          <Titlebar onContactsPopup={handleContactsPopup} />
          <Filterbar />
          <div className="px-8">
            <Table leads={leads} />
          </div>
          <Pagination />
        </div>
      </div>
    </div>
  );
};

export default BookOfBusinessComponent;
