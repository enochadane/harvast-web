import React from 'react';

type StatsCardProps = {
  name: string;
  value: string | number;
};

const StatsCard = ({ name, value }: StatsCardProps) => {
  return (
    <div className="border border-gray-light rounded-[4px] px-5 py-8 space-y-2">
      <p className="text-sm text-gray-dark font-semibold">{name}</p>
      <div className="text-5xl">{value}</div>
    </div>
  );
};

export default StatsCard;
