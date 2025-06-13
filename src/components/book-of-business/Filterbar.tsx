'use client';

import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';

import { BsDownload } from 'react-icons/bs';
import Papa from 'papaparse';
import moment from 'moment';

import Searchbar from '@components/common/Searchbar';
import PrimaryButton from '@components/common/PrimaryButton';
import { useFilterContext } from '@/context/FilterContext';
import { ICustomer } from '@/types/leads';
import { filterOptions, sortOptions } from '@/utils/sortOptions';
import { Option } from '@/types/clients';
import { FilterByOption, IFilter } from '@/types/filter';

type FilterbarProps = {
  customers: ICustomer[];
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<any>>;
};

const Filterbar = ({ customers, filters, setFilters }: FilterbarProps) => {
  const [toggleSortBy, setToggleSortBy] = useState<boolean>(false);
  const [toggleFilterBy, setToggleFilterBy] = useState<boolean>(false);
  const [csvData, setCsvData] = useState('');
  const { activeFilter, setActiveFilter } = useFilterContext();

  const sortRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  const handleSortByClick = () => {
    setToggleSortBy(!toggleSortBy);
    setToggleFilterBy(false);
  };

  const handleFilterByClick = () => {
    setToggleFilterBy(!toggleFilterBy);
    setToggleSortBy(false);
  };

  const handleSortByOptionClick = (option: Option) => {
    setFilters({ ...filters, page: 0, sortBy: option.value, sort: 'ASC' });
    setToggleSortBy(false);
  };

  const handleFilterByOptionClick = (option: FilterByOption) => {
    const newFilters = { ...filters, page: 0, ...option.value };

    if ('leadTemperature' in option.value) {
      delete newFilters.interestLevel;
    }

    if ('interestLevel' in option.value) {
      delete newFilters.leadTemperature;
    }

    setFilters(newFilters);
    setToggleFilterBy(false);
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

  const handleClickOutside = (event: MouseEvent) => {
    if (
      sortRef.current &&
      !sortRef.current.contains(event.target as Node) &&
      filterRef.current &&
      !filterRef.current.contains(event.target as Node)
    ) {
      setToggleSortBy(false);
      setToggleFilterBy(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const generateCSV = () => {
      if (!customers) {
        return;
      }

      const filteredCustomers = customers.flatMap((customer) => {
        const { firstName, lastName, email, phone } = customer.client;

        const locations = customer.locations.map((location) => {
          const {
            address1 = '',
            address2 = '',
            leadTemperature = '',
          } = location;

          return {
            firstName,
            lastName,
            email,
            phone,
            leadTemperature,
            address: address1 || address2,
          };
        });

        if (locations.length === 0) {
          return [
            {
              firstName,
              lastName,
              email,
              phone,
              leadTemperature: '',
              address: '',
            },
          ];
        }

        return locations;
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
    link.setAttribute(
      'download',
      `Harvast_Contacts_${moment(new Date()).format('DD-MM-YYYY')}`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col lg:flex-row justify-between sm:space-x-5 space-y-5 lg:space-y-0 px-8 lg:pr-16 py-7">
      <div className="flex flex-col justify-between space-y-5 xl-2xl:space-y-0 xl-2xl:flex-row flex-1">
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

        <div className="flex">
          <div>
            <Searchbar filters={filters} setFilters={setFilters} />
          </div>
        </div>
      </div>

      <div className="flex space-x-5">
        <div className="flex space-x-5">
          <div ref={sortRef}>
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
                        handleSortByOptionClick(option);
                      }}
                    >
                      {option.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div ref={filterRef}>
            <PrimaryButton
              label="Filter"
              imageSrc="/images/icons/funnel.png"
              className="bg-white border border-black rounded-md py-2 text-sm font-medium"
              onClick={handleFilterByClick}
            />
            {toggleFilterBy && (
              <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
                <div className="py-1">
                  {filterOptions(activeFilter).map((option, index) => (
                    <button
                      key={index}
                      className="flex justify-start w-[80%] mx-2 px-4 py-2 text-sm hover:bg-gray-lighter"
                      onClick={() => {
                        handleFilterByOptionClick(option);
                      }}
                    >
                      {option.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <button className="flex items-start p-2" onClick={downloadCSV}>
          <BsDownload size={20} />
        </button>
      </div>
    </div>
  );
};

export default Filterbar;
