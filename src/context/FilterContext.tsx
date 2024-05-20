'use client';

import React, { createContext, useContext, useMemo, useState } from 'react';
import { IFilterContextProps } from '@/types/filter';

const FilterContext = createContext({
  activeFilter: 'all_contacts',
  // eslint-disable-next-line no-unused-vars
  setActiveFilter: (filter: string) => {},
});

export const FilterContextWrapper = (props: any) => {
  const [activeFilter, setActiveFilter] = useState<string>('all_contacts');

  const sharedState: IFilterContextProps = useMemo(
    () => ({
      activeFilter,
      setActiveFilter,
    }),
    [activeFilter]
  );

  return (
    <FilterContext.Provider value={sharedState}>
      {props.children}
    </FilterContext.Provider>
  );
};

export const useFilterContext = () => {
  return useContext(FilterContext);
};
