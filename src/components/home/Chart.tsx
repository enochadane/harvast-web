import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  Legend,
  XAxisProps,
} from 'recharts';

type MonthData = {
  name: string;
  totalLeads: number;
  totalConversations?: number;
  averageLeadGen?: number;
};

type YearData = {
  year: number;
  months: MonthData[];
};

type FlatData = {
  name: string;
  totalLeads: number;
};

type ChartProps = {
  data: (YearData | FlatData)[];
};

const flattenAndFormatData = (data: YearData[]): FlatData[] => {
  const flattened: FlatData[] = [];

  data.forEach((yearData) => {
    yearData.months.forEach((monthData) => {
      flattened.push({
        name: `${yearData.year}-${monthData.name}`,
        // month: monthData.name,
        // year: yearData.year,
        totalLeads: monthData.totalLeads,
      });
    });
  });

  return flattened;
};

const monthTickFormatter = (tick: string | number): string => {
  if (typeof tick === 'string') {
    const parts = tick.split('-');
    return parts[1] || tick;
  }
  return tick.toString();
};

const renderYearTick: XAxisProps['tick'] = (tickProps: any): any => {
  const { x, y, payload } = tickProps;
  const { value } = payload;
  const parts = value.split('-');

  if (parts.length > 1 && parts[1] === 'Jul') {
    return (
      <text x={x + 15} y={y} dy={16} textAnchor="middle" fill="#666">
        {parts[0]}
      </text>
    );
  }
  return null;
};

const processData = (data: (YearData | FlatData)[]): FlatData[] => {
  if (
    data?.length > 0 &&
    Object.prototype.hasOwnProperty.call(data[0], 'year')
  ) {
    return flattenAndFormatData(data as YearData[]);
  }
  return data as FlatData[];
};

const calculateBarSize = (dataLength: number): number => {
  if (dataLength < 10) return 30;
  if (dataLength < 20) return 20;
  if (dataLength < 50) return 10;
  return 5;
};

const addSpacesBetweenYears = (data: FlatData[]): FlatData[] => {
  const spacedData: FlatData[] = [];
  let currentYear: string | null = null;

  data?.forEach((entry) => {
    const parts = entry.name.split('-');
    if (parts.length > 1) {
      const year = parts[0];
      if (year !== currentYear) {
        if (currentYear !== null) {
          spacedData.push({
            name: `${currentYear}                 `,
            // month: 'spacer',
            // year: currentYear,
            totalLeads: 0,
          });
        }
        currentYear = year;
      }
      spacedData.push(entry);
    }
  });

  return spacedData;
};

export const Chart = ({ data }: ChartProps) => {
  let formattedData = processData(data);
  const isHierarchicalData =
    data?.length > 0 && Object.prototype.hasOwnProperty.call(data[0], 'year');

  if (isHierarchicalData) {
    formattedData = addSpacesBetweenYears(formattedData);
  }
  const barSize = calculateBarSize(formattedData?.length);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        width={500}
        height={300}
        data={formattedData}
        barSize={barSize}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 20,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="name"
          tickFormatter={monthTickFormatter}
          tickLine={false}
        />
        {data?.length > 0 &&
          Object.prototype.hasOwnProperty.call(data[0], 'year') && (
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              interval={0}
              tick={renderYearTick}
              height={30}
              scale="band"
              xAxisId="year"
            />
          )}
        <YAxis
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => value.toString()}
          domain={[0, 'dataMax + 5']}
          label={{
            value: 'Number of Leads',
            angle: -90,
            position: 'insideLeft',
          }}
        />
        <Tooltip cursor={false} />
        <Legend />
        <Bar dataKey="totalLeads" fill="#000" name="Total Leads" />
      </BarChart>
    </ResponsiveContainer>
  );
};
