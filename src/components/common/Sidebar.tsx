/* eslint-disable no-unused-vars */
/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useState } from 'react';
import { PiChartPie } from 'react-icons/pi';
import { TiContacts } from 'react-icons/ti';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

type Item = {
  title: string;
  icon: string;
  route?: string;
};

type SidebarProps = {
  onClose?: () => void;
};

const Sidebar = ({ onClose }: SidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    if (pathname === '/book-of-business') {
      setActiveIndex(1);
    }
  }, [pathname]);

  const handleItemClick = (index: number) => {
    setActiveIndex(index);
    if (onClose) {
      onClose();
    }
  };

  const navItems = [
    { title: 'Home', icon: <PiChartPie size={20} />, route: '/' },
    {
      title: 'Book of Business',
      icon: <TiContacts size={20} />,
      route: '/book-of-business',
    },
  ];

  return (
    <div className="flex flex-col bg-custom-gray-lightest border-r border-gray-light h-full w-3/4 lg:w-56">
      <div className="flex items-center justify-center h-20 border-b border-gray-light">
        <Link href="/">
          <img src="/images/logo.png" alt="Logo" className="h-8" />
        </Link>
      </div>
      <nav className="flex flex-col py-5 px-3">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => {
              handleItemClick(index);
              if (item.route) {
                router.push(item.route);
              }
            }}
            className={`flex items-center py-2 px-4 space-x-2 text-base font-medium rounded-lg ${activeIndex === index ? 'bg-gray-lighter text-black' : 'text-gray-dark'}`}
          >
            <div>{item.icon}</div>
            <div>{item.title}</div>
          </button>
        ))}
      </nav>

      {/* <div className="space-y-2 px-3 py-5 border-t border-gray-light text-gray-dark">
        <h3 className="text-xs font-medium px-4">DATABASE</h3>
        <nav className="flex flex-col flex-grow">
          {databaseItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center py-2 px-4 text-base font-medium rounded-lg text-[15px]"
              onClick={() => {
                if (item.route) {
                  router.push(item.route);
                }
              }}
            >
              <img src={item.icon} alt={item.title} className="h-5 mr-2" />
              {item.title}
            </button>
          ))}
        </nav>
      </div>

      <div className="space-y-2 px-3 py-5 border-t border-gray-light text-gray-dark">
        <nav className="flex flex-col flex-grow">
          {settingItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center py-2 px-4 text-base font-medium rounded-lg text-[15px]"
            >
              <img src={item.icon} alt={item.title} className="h-5 mr-2" />
              {item.title}
            </button>
          ))}
        </nav>
      </div> */}
    </div>
  );
};

export default Sidebar;
