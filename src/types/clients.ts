/* eslint-disable no-unused-vars */
import { ICustomer } from '@/types/leads';
import { Dispatch, SetStateAction } from 'react';
import { IFilter, IPaginationData } from '@/types/filter';

export interface IClient {
  uuid: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  createdAt: Date;
  updatedAt: Date;
  buying: boolean;
  selling: boolean;
}

interface AddressObject {
  isImported: boolean;
  street: string;
  city: string;
  state: string;
  zip: string;
  address: string;
  unit: string;
}

export interface CreateClientResponse {
  uuid: string;
}

export type Option = {
  text: string;
  value: string;
};

export interface ICustomersContextProps {
  customers: ICustomer[];
  setCustomers: Dispatch<SetStateAction<ICustomer[]>>;
  customersCount: number;
  setCustomersCount: Dispatch<SetStateAction<number>>;
  doorKnockCount?: number;
  setDoorKnockCount?: Dispatch<SetStateAction<number>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<IFilter>>;
  createClient?: (clientData: any) => Promise<{
    uuid: string;
  }>;
  createLocation?: (locationData: any) => Promise<{
    success: boolean;
  }>;
  paginationData: IPaginationData;
  setPaginationData: Dispatch<SetStateAction<IPaginationData>>;
}
