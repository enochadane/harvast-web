/* eslint-disable no-unused-vars */
/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';

import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { dropdownOptions } from '@/utils/dropdownOptions';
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
    onClearDateFilter(dropdownOptions[0]);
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
          endDate
            ? moment(endDate).subtract(1, 'day').toDate()
            : moment().subtract(1, 'day').toDate()
        }
      />
      <DatePicker
        selected={endDate}
        onChange={handleEndDateChange}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        placeholderText="End Date"
        className="border border-gray-300 px-3 py-2 rounded-md"
        maxDate={maxDate}
        minDate={moment(startDate).add(1, 'day').toDate()}
      />
      <button className="" onClick={handleClearDateFilter}>
        <img src="/images/icons/close.png" alt="menu icon" height={24} />
      </button>
    </div>
  );
};

export default DateRangeSelector;
