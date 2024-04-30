import { IAgent } from '@/types/leads';
import { Dispatch, SetStateAction } from 'react';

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

export interface IClientsContextProps {
  clients: IClient[];
  setClients: Dispatch<SetStateAction<IClient[]>>;
  clientsCount: number;
  setClientsCount: Dispatch<SetStateAction<number>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
}
