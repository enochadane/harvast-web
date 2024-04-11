'use client';

import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
} from 'recharts';

export const Chart = () => {
  const pageData = [
    {
      name: 'Jan',
      uv: 0,
      pv: 2400,
      amt: 2400,
    },
    {
      name: 'Feb',
      uv: 3000,
      pv: 1398,
      amt: 2210,
    },
    {
      name: 'Mar',
      uv: 2000,
      pv: 9800,
      amt: 2290,
    },
    {
      name: 'Apr',
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: 'May',
      uv: 0,
      pv: 4800,
      amt: 2181,
    },
    {
      name: 'Jun',
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
    {
      name: 'Jul',
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
    {
      name: 'Aug',
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: 'Sep',
      uv: 1890,
      pv: 4800,
      amt: 2181,
    },
    {
      name: 'Oct',
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
    {
      name: 'Nov',
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
    {
      name: 'Dec',
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
  ];

  const yAxisTickFormatter = (value: number) => {
    const percentage = (value / 12000) * 100;
    return `${percentage}%`;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        width={500}
        height={300}
        data={pageData}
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
        />
        <Tooltip />
        {/* <Legend /> */}
        <Bar dataKey="pv" stackId="a" fill="#D8D8D8" />
        <Bar dataKey="uv" stackId="a" fill="#000000" />
      </BarChart>
    </ResponsiveContainer>
  );
};
