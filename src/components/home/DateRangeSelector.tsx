/* eslint-disable no-unused-vars */
/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';

import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Option } from '@/types/clients';

type DateRangeSelectorProps = {
  onChange: (start: Date, end: Date) => void;
  onClearDateFilter: (option: Option) => void;
};

const DateRangeSelector = ({
  onChange,
  onClearDateFilter,
}: DateRangeSelectorProps) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const maxDate = moment().toDate();
  const minDate = moment().subtract(8, 'year').toDate();

  const oneYearLess = endDate
    ? moment(endDate).subtract(1, 'year').toDate()
    : minDate;

  const afterYear = startDate ? moment(startDate).add(1, 'year') : moment();

  const oneYearMore = afterYear.isAfter(moment(maxDate))
    ? maxDate
    : afterYear.toDate();

  const handleStartDateChange = (startDate: Date) => {
    if (!endDate || moment(startDate).isBefore(endDate)) {
      setStartDate(startDate);
      if (endDate) {
        onChange(startDate, endDate);
      }
    }
  };

  const handleEndDateChange = (endDate: Date) => {
    if (!startDate || moment(endDate).isAfter(startDate)) {
      setEndDate(endDate);
      if (startDate) {
        onChange(startDate, endDate);
      }
    }
  };

  const handleClearDateFilter = () => {
    onClearDateFilter({ text: 'YTD', value: 'YTD' });
  };

  return (
    <div className="flex space-x-4">
      <DatePicker
        selected={startDate}
        onChange={handleStartDateChange}
        selectsStart
        startDate={startDate}
        endDate={endDate}
        placeholderText="Start Date"
        className="border border-gray-300 px-3 py-2 rounded-md"
        maxDate={
          endDate ? moment(endDate).subtract(1, 'day').toDate() : maxDate
        }
        minDate={oneYearLess}
      />
      <DatePicker
        selected={endDate}
        onChange={handleEndDateChange}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        placeholderText="End Date"
        className="border border-gray-300 px-3 py-2 rounded-md"
        maxDate={oneYearMore}
        minDate={startDate ? moment(startDate).add(1, 'day').toDate() : minDate}
      />
      <button className="" onClick={handleClearDateFilter}>
        <img src="/images/icons/close.png" alt="menu icon" height={24} />
      </button>
    </div>
  );
};

export default DateRangeSelector;
