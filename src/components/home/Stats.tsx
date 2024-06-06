import React from 'react';
import StatsCard from '@components/home/StatsCard';
import { useLeadsContext } from '@/context/LeadsContext';
import { useClientsContext } from '@/context/ClientsContext';
import { useContactsContext } from '@/context/ContactsContext';

const Stats = () => {
  const { customersCount: leadsCount } = useLeadsContext();
  const { customersCount: clientsCount } = useClientsContext();
  const { customersCount: contactsCount, doorKnockCount } =
    useContactsContext();

  const stats = [
    {
      name: 'Leads Created',
      value: leadsCount,
    },
    {
      name: 'Doors Knocked',
      value: doorKnockCount || 0,
    },
    {
      name: 'Conversations',
      value: contactsCount,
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
