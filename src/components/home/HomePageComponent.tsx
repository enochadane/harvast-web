/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';

import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import Stats from '@/components/home/Stats';
import Titlebar from '@/components/home/Titlebar';
import LeadGenerationStats from '@/components/home/LeadGenerationStats';
import HomeValueCalculator from '@/components/homeValuation/HomeValueCalculator';
import Modal from '@components/common/modal';
import FloatingButton from '@components/common/FloatingButton';

const HomePageComponent = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenSidebar = () => {
    setOpenSidebar(true);
  };

  const handleCloseSidebar = () => {
    setOpenSidebar(false);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <main className="flex min-h-screen relative">
      {openSidebar && (
        <div className="absolute inset-0 z-20 bg-gray-light bg-opacity-70 lg:static">
          <Sidebar />
          <button
            className="absolute top-0 right-0 m-8"
            onClick={handleCloseSidebar}
          >
            <img src="/images/icons/close.png" alt="menu icon" height={24} />
          </button>
        </div>
      )}
      <div className="hidden lg:flex">
        <Sidebar onClose={handleCloseSidebar} />
      </div>
      <div className="w-full overflow-x-hidden">
        <Header onOpen={handleOpenSidebar} />
        <div className="pb-10">
          <Titlebar />
          <Stats />
          <LeadGenerationStats />
          <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
            <HomeValueCalculator />
          </Modal>
        </div>
      </div>
      <FloatingButton onClick={handleOpenModal} />
    </main>
  );
};

export default HomePageComponent;
