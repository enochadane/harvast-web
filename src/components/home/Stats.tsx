import React from 'react';
import StatsCard from './StatsCard';

const Stats = () => {
  const stats = [
    {
      name: 'Leads Created',
      value: '42',
    },
    {
      name: 'Meetings',
      value: '0',
    },
    {
      name: 'Conversations',
      value: '162',
    },
    {
      name: 'Clients',
      value: '2',
    },
  ];

  return (
    <div className="flex justify-evenly p-5 space-x-5">
      {stats.map((stat, index) => (
        <StatsCard key={index} name={stat.name} value={stat.value} />
      ))}
    </div>
  );
};

export default Stats;
