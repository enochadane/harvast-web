import { Dispatch, SetStateAction } from 'react';

export interface IFilter {
  page: number;
  pageSize: number;
  sortBy: string;
  sort: string;
  search: string;
  leadTemperature?: string;
  interestLevel?: string;
}

export type FilterByOption = {
  text: string;
  value: {
    leadTemperature?: string;
    interestLevel?: string;
  };
};

export interface IPaginationData {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

export interface IFilterContextProps {
  activeFilter: string;
  setActiveFilter: Dispatch<SetStateAction<string>>;
}
