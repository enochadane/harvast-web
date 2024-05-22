import { FilterContextWrapper } from '@/context/FilterContext';
import { ProspectsContextWrapper } from '@/context/ProspectsContext';
import React from 'react';

const BoBLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <FilterContextWrapper>
      <ProspectsContextWrapper>{children}</ProspectsContextWrapper>
    </FilterContextWrapper>
  );
};

export default BoBLayout;
