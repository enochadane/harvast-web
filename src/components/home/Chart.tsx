/* eslint-disable no-case-declarations */
import React from 'react';

import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from 'recharts';
import moment from 'moment';

type ChartProps = {
  selectedType: string;
  startDate: Date;
  endDate: Date;
};

const getCustomDateRangeData = (startDate: Date, endDate: Date) => {
  if (!startDate || !endDate) return [];

  const start = moment(startDate);
  const end = moment(endDate);

  const diffDays = end.diff(start, 'days');
  const diffMonths = end.diff(start, 'months');

  if (diffDays > 365 || diffMonths > 12) {
    // Show months on x-axis
    const data = [];
    let currentDate = start.clone();
    while (currentDate.isSameOrBefore(end)) {
      data.push({
        name: currentDate.format('MMMM'),
        'Lead Gen': Math.floor(Math.random() * 100),
      });
      currentDate = currentDate.clone().add(1, 'month');
    }
    return data;
  } else if (diffMonths > 2) {
    // Show months on x-axis
    const data = [];
    let currentDate = start.clone();
    while (currentDate.isSameOrBefore(end)) {
      data.push({
        name: currentDate.format('MMMM'),
        'Lead Gen': Math.floor(Math.random() * 100),
      });
      currentDate = currentDate.clone().add(1, 'month');
    }
    return data;
  } else if (diffDays > 7) {
    // Show weeks on x-axis
    const data = [];
    let currentDate = start.clone();
    while (currentDate.isSameOrBefore(end)) {
      data.push({
        name: `Week ${currentDate.week()}`,
        'Lead Gen': Math.floor(Math.random() * 100),
      });
      currentDate = currentDate.clone().add(1, 'week');
    }
    return data;
  } else {
    // Show days of the week on x-axis
    const data = [];
    let currentDate = start.clone();
    while (currentDate.isSameOrBefore(end)) {
      data.push({
        name: currentDate.format('ddd'),
        'Lead Gen': Math.floor(Math.random() * 100),
      });
      currentDate = currentDate.clone().add(1, 'day');
    }
    return data;
  }
};

const getData = (type: string, startDate: Date, endDate: Date) => {
  const startOfMonth = moment().startOf('month');
  const endOfMonth = moment().endOf('month');

  switch (type) {
    case 'WTD':
      return [
        { name: 'Mon', 'Lead Gen': 20 },
        { name: 'Tue', 'Lead Gen': 30 },
        { name: 'Wed', 'Lead Gen': 50 },
        { name: 'Thu', 'Lead Gen': 40 },
        { name: 'Fri', 'Lead Gen': 70 },
        { name: 'Sat', 'Lead Gen': 60 },
        { name: 'Sun', 'Lead Gen': 90 },
      ];
    case 'MTD':
      const weeksInMonth = [];
      let currentWeekStart = startOfMonth;

      while (currentWeekStart.isBefore(endOfMonth)) {
        let currentWeekEnd = currentWeekStart.clone().endOf('week');
        if (currentWeekEnd.isAfter(endOfMonth)) {
          currentWeekEnd = endOfMonth;
        }
        weeksInMonth.push({
          name: `Week ${currentWeekStart.week() - startOfMonth.week() + 1}`,
          'Lead Gen': Math.floor(Math.random() * 100),
        });
        currentWeekStart = currentWeekEnd.clone().add(1, 'day');
      }

      return weeksInMonth;
    case 'YTD':
      return [
        { name: 'Jan', 'Lead Gen': 75 },
        { name: 'Feb', 'Lead Gen': 40 },
        { name: 'Mar', 'Lead Gen': 90 },
        { name: 'Apr', 'Lead Gen': 50 },
        { name: 'May', 'Lead Gen': 60 },
        { name: 'Jun', 'Lead Gen': 30 },
        { name: 'Jul', 'Lead Gen': 15 },
        { name: 'Aug', 'Lead Gen': 60 },
        { name: 'Sep', 'Lead Gen': 70 },
        { name: 'Oct', 'Lead Gen': 65 },
        { name: 'Nov', 'Lead Gen': 90 },
        { name: 'Dec', 'Lead Gen': 70 },
      ];
    case 'dateRange':
      return getCustomDateRangeData(startDate, endDate);
    default:
      return [];
  }
};

export const Chart = ({ selectedType, startDate, endDate }: ChartProps) => {
  const yAxisTickFormatter = (value: number) => {
    return `${value}%`;
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        width={500}
        height={300}
        data={getData(selectedType, startDate, endDate)}
        barSize={32}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 20,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} />
        <YAxis
          axisLine={false}
          tickLine={false}
          tickFormatter={yAxisTickFormatter}
          domain={[0, 100]}
        />
        <Tooltip cursor={false} />
        <Bar dataKey="Lead Gen" fill="#D8D8D8" />
      </BarChart>
    </ResponsiveContainer>
  );
};
