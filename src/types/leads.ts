import { Dispatch, SetStateAction } from 'react';
import { IClient } from '@/types/clients';
import { IPaginationData } from '@/types/filter';

export interface ICustomer {
  locations: ILocation[];
  client: IClient;
  agent: IAgent;
}

export interface IAgent {
  uuid: string;
  firstName: string;
  lastName: string;
  avatarUrl: string;
}

export interface ILocation {
  uuid: string;
  signed: boolean;
  sold: boolean;
  address1: string;
  address2: string;
  neighborhood: string;
  city: string;
  province: string;
  postal: string;
  country: string;
  latitude: string;
  longitude: string;
  interestLevel: string;
  tagsAsJson: string[];
  followupSettingsAsJson: {
    call: boolean;
    email: boolean;
    estimate: boolean;
    appointment: boolean;
  };
  notes: string;
  has_appointment: boolean;
  leadTemperature: string;
}

export interface ILeadsContextProps {
  leads: ICustomer[];
  setLeads: Dispatch<SetStateAction<ICustomer[]>>;
  leadsCount: number;
  setLeadsCount: Dispatch<SetStateAction<number>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  paginationData: IPaginationData;
  setPaginationData: Dispatch<SetStateAction<IPaginationData>>;
}
