/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from 'react';
import { Chart } from '@components/home/Chart';
import { Option } from '@/types/clients';
import CustomDropdown from '@components/home/CustomDropdown';
import DateRangeSelector from '@components/home/DateRangeSelector';
import { useChartContext } from '@/context/ChartContext';
import { dropdownOptions } from '@/utils/dropdownOptions';

const LeadGenerationStats = () => {
  const [selectedType, setSelectedType] = useState('all-time');
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [averageLeadGen, setAverageLeadGen] = useState(0);
  const [data, setData] = useState<any[]>([]);

  const {
    allTimeData,
    ytdData,
    mtdData,
    wtdData,
    customData,
    setTimeFrame,
    setStartDate: setContextStartDate,
    setEndDate: setContextEndDate,
  } = useChartContext();

  const handleSelect = (option: Option) => {
    setSelectedType(option.value);
  };

  const handleDateRangeChange = (start: Date, end: Date) => {
    setStartDate(start);
    setEndDate(end);
  };

  const filterAllTimeData = (allTimeData: any) => {
    const startIndex = allTimeData?.findIndex((yearData: any) =>
      yearData.months.some(
        (monthData: any) =>
          monthData.totalLeads ||
          monthData.totalConversations ||
          monthData.averageLeadGen
      )
    );

    if (startIndex === -1) {
      const currentYear = new Date().getFullYear();
      const lastYearData = allTimeData.find(
        (yearData: any) => yearData.year === currentYear
      );
      return lastYearData ? [lastYearData] : [];
    }

    return allTimeData?.slice(startIndex);
  };

  useEffect(() => {
    let filteredAllTimeData;
    switch (selectedType) {
      case 'all-time':
        filteredAllTimeData = filterAllTimeData(allTimeData?.data);
        setData(filteredAllTimeData);
        setAverageLeadGen(allTimeData?.averageLeadGen);
        break;
      case 'ytd':
        setData(ytdData?.data);
        setAverageLeadGen(ytdData?.averageLeadGen);
        break;
      case 'mtd':
        setData(mtdData?.data);
        setAverageLeadGen(mtdData?.averageLeadGen);
        break;
      case 'wtd':
        setData(wtdData.data);
        setAverageLeadGen(wtdData?.averageLeadGen);
        break;
      case 'custom':
        setTimeFrame('custom');
        setContextStartDate(startDate);
        setContextEndDate(endDate);
        setData(customData?.data);
        setAverageLeadGen(customData?.averageLeadGen);
        break;
      default:
        setData(allTimeData?.data);
        setAverageLeadGen(allTimeData?.averageLeadGen);
        break;
    }
  }, [
    selectedType,
    startDate,
    endDate,
    allTimeData,
    ytdData,
    mtdData,
    wtdData,
    customData,
    setTimeFrame,
    setContextStartDate,
    setContextEndDate,
  ]);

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
                <p className="text-[32px] font-medium">
                  {Math.round(averageLeadGen)}%
                </p>
                {/* <div className="flex items-center bg-custom-green rounded-full px-2 space-x-2">
                  <div className="">
                    <img src="/images/icons/trend-up.png" alt="trend up" />
                  </div>
                  <div className="">
                    <p className="text-custom-green-alt">12%</p>
                  </div>
                </div> */}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-dark">
                  Average Lead Generation Rate
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center space-x-0 space-y-5 lg:flex-row lg:space-y-0 lg:space-x-5">
              {selectedType === 'custom' ? (
                <DateRangeSelector
                  onChange={handleDateRangeChange}
                  onClearDateFilter={handleSelect}
                />
              ) : (
                <CustomDropdown
                  options={dropdownOptions}
                  onSelect={handleSelect}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="h-[400px] min-w-[850px]">
        <Chart data={data} />
      </div>
    </div>
  );
};

export default LeadGenerationStats;
