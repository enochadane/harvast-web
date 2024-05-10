/* eslint-disable no-unused-vars */
import { IAgent } from '@/types/leads';
import { Dispatch, SetStateAction } from 'react';
import { IFilter } from '@/types/filter';

export interface IClient {
  uuid: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  buying: boolean;
  selling: boolean;
  agent: IAgent;
}

export interface CreateClientResponse {
  uuid: string;
}

export type Option = {
  text: string;
  value: string;
};

export interface IClientsContextProps {
  clients: IClient[];
  setClients: Dispatch<SetStateAction<IClient[]>>;
  clientsCount: number;
  setClientsCount: Dispatch<SetStateAction<number>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<any>>;
  createClient: (clientData: any) => Promise<{
    uuid: string;
  }>;
  createLocation: (locationData: any) => Promise<{
    success: boolean;
  }>;
}
