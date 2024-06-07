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
import { useChartContext } from '@/context/ChartContext';

type ChartProps = {
  selectedType: string;
  startDate: Date;
  endDate: Date;
  // eslint-disable-next-line no-unused-vars
  onCalculateAverageLeadGen: (data: any[]) => void;
};

export const Chart = ({
  selectedType,
  startDate,
  endDate,
  onCalculateAverageLeadGen,
}: ChartProps) => {
  const {
    ytdData,
    mtdData,
    wtdData,
    customData,
    setTimeFrame,
    setStartDate,
    setEndDate,
  } = useChartContext();

  let data;
  switch (selectedType) {
    case 'ytd':
      data = ytdData;
      onCalculateAverageLeadGen(ytdData);
      break;
    case 'mtd':
      data = mtdData;
      onCalculateAverageLeadGen(mtdData);
      break;
    case 'wtd':
      data = wtdData;
      onCalculateAverageLeadGen(wtdData);
      break;
    case 'custom':
      setTimeFrame('custom');
      setStartDate(startDate);
      setEndDate(endDate);
      data = customData;
      onCalculateAverageLeadGen(customData);
      break;
    default:
      data = ytdData;
      break;
  }

  const yAxisTickFormatter = (value: number) => {
    return `${value}%`;
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        width={500}
        height={300}
        data={data}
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
        <Bar dataKey="leadGen" fill="#D8D8D8" />
      </BarChart>
    </ResponsiveContainer>
  );
};
