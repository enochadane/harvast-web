import { Dispatch, SetStateAction } from 'react';

export interface IFilter {
  page: number;
  sortBy: string;
  sortOrder: string;
}
export interface IFilterContextProps {
  activeFilterIndex: number;
  setActiveFilterIndex: Dispatch<SetStateAction<number>>;
}
