import React from 'react';

type StatsCardProps = {
  name: string;
  value: string;
};

const StatsCard = ({ name, value }: StatsCardProps) => {
  return (
    <div className="border border-gray-light rounded-[4px] w-1/4 px-5 py-8 space-y-2">
      <p className="text-sm text-gray-dark font-semibold">{name}</p>
      <div className="text-5xl">{value}</div>
    </div>
  );
};

export default StatsCard;
