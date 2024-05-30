/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { Chart } from '@components/home/Chart';
import { Option } from '@/types/clients';
import CustomDropdown from './CustomDropdown';

const LeadGenerationStats = () => {
  const handleSelect = (option: Option) => {
    console.log('Selected option:', option);
  };

  const dropdownOptions = [
    { text: 'WTD', value: 'WTD' },
    { text: 'MTD', value: 'MTD' },
    { text: 'YTD', value: 'YTD' },
    { text: 'Select date range', value: 'dateRange' },
  ];

  return (
    <div
      className="border rounded-lg m-8 overflow-x-auto"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      <div className="p-8 min-w-[850px]">
        <h2 className="text-xl font-semibold">Lead Generation Stats</h2>
        <div>
          <div className="flex flex-col space-y-5 xl:flex-row xl:space-y-0 justify-between items-start">
            <div>
              <div className="flex items-center space-x-5">
                <p className="text-[32px] font-medium">23%</p>
                <div className="flex items-center bg-custom-green rounded-full px-2 space-x-2">
                  <div className="">
                    <img src="/images/icons/trend-up.png" alt="trend up" />
                  </div>
                  <div className="">
                    <p className="text-custom-green-alt">12%</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-dark">
                  Average Lead Generation Rate
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center space-x-0 space-y-5 lg:flex-row lg:space-y-0 lg:space-x-5">
              <CustomDropdown
                options={dropdownOptions}
                onSelect={handleSelect}
              />

              {/* <div className="flex items-center space-x-5">
                <button className="flex items-center px-2 py-2 space-x-2 border border-custom-gray-lighter-alt rounded-[4px]">
                  <span className="text-sm font-medium">WTD</span>
                  <span>
                    <img
                      src="/images/icons/caret-down.png"
                      alt="dropdown icon"
                    />
                  </span>
                </button>

                <button className="flex items-center px-2 py-2 space-x-2 border border-custom-gray-lighter-alt rounded-[4px]">
                  <span className="text-sm font-medium">MTD</span>
                  <span>
                    <img
                      src="/images/icons/caret-down.png"
                      alt="dropdown icon"
                    />
                  </span>
                </button>

                <button className="flex items-center px-2 py-2 space-x-2 border border-custom-gray-lighter-alt rounded-[4px]">
                  <span className="text-sm font-medium">YTD</span>
                  <span>
                    <img
                      src="/images/icons/caret-down.png"
                      alt="dropdown icon"
                    />
                  </span>
                </button>
              </div>

              <button className="flex items-center px-2 py-2 space-x-2 border border-custom-gray-lighter-alt rounded-[4px]">
                <span className="text-sm font-medium">
                  January, 2023 - December, 2023
                </span>
                <span>
                  <img src="/images/icons/caret-down.png" alt="dropdown icon" />
                </span>
              </button> */}
            </div>
          </div>
        </div>
      </div>
      <div className="h-[400px] min-w-[850px]">
        <Chart />
      </div>
    </div>
  );
};

export default LeadGenerationStats;
