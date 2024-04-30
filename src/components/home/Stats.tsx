import React from 'react';
import StatsCard from '@components/home/StatsCard';
import { useLeadsContext } from '@/context/LeadsContext';

const Stats = () => {
  const { paginationData, conversationsCount } = useLeadsContext();

  const stats = [
    {
      name: 'Leads Created',
      value: paginationData.totalItems.toString(),
    },
    {
      name: 'Meetings',
      value: '0',
    },
    {
      name: 'Conversations',
      value: conversationsCount.toString(),
    },
    {
      name: 'Clients',
      value: '2',
    },
  ];

  return (
    <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 py-5 px-8">
      {stats.map((stat, index) => (
        <StatsCard key={index} name={stat.name} value={stat.value} />
      ))}
    </div>
  );
};

export default Stats;
