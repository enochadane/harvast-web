import { Dispatch, SetStateAction } from 'react';
import { IClient } from '@/types/clients';

export interface ILead {
  location: ILocation;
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

export interface IPaginationData {
  page: number;
}

export type LeadOrClientContact =
  | ILead
  | { client: IClient; location?: ILocation; agent?: IAgent };

export interface ILeadsContextProps {
  leads: ILead[];
  setLeads: Dispatch<SetStateAction<ILead[]>>;
  leadsCount: number;
  setLeadsCount: Dispatch<SetStateAction<number>>;
  clientsCount: number;
  setClientsCount: Dispatch<SetStateAction<number>>;
  conversationsCount: number;
  setConversationsCount: Dispatch<SetStateAction<number>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  paginationData: IPaginationData;
  setPaginationData: Dispatch<SetStateAction<IPaginationData>>;
}
