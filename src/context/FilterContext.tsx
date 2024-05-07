'use client';

import React, { createContext, useContext, useState } from 'react';
import { IFilterContextProps } from '@/types/filter';

const FilterContext = createContext({
  activeFilterIndex: 0,
  // eslint-disable-next-line no-unused-vars
  setActiveFilterIndex: (index: number) => {},
});

export const FilterContextWrapper = (props: any) => {
  const [activeFilterIndex, setActiveFilterIndex] = useState<number>(0);

  const sharedState: IFilterContextProps = {
    activeFilterIndex,
    setActiveFilterIndex,
  };

  return (
    <FilterContext.Provider value={sharedState}>
      {props.children}
    </FilterContext.Provider>
  );
};

export const useFilterContext = () => {
  return useContext(FilterContext);
};
