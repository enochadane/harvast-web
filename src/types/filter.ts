import { Dispatch, SetStateAction } from 'react';

export interface IFilterContextProps {
  activeFilterIndex: number;
  setActiveFilterIndex: Dispatch<SetStateAction<number>>;
}
