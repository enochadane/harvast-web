import React from 'react';
import StatsCard from '@components/home/StatsCard';
import { useLeadsContext } from '@/context/LeadsContext';
import { useClientsContext } from '@/context/ClientsContext';

const Stats = () => {
  const { paginationData, conversationsCount } = useLeadsContext();
  const { clientsCount } = useClientsContext();

  const stats = [
    {
      name: 'Leads Created',
      value: paginationData.totalItems,
    },
    {
      name: 'Meetings',
      value: 'TBD',
    },
    {
      name: 'Conversations',
      value: conversationsCount,
    },
    {
      name: 'Clients',
      value: clientsCount,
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
