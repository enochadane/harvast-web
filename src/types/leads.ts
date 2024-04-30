import { Dispatch, SetStateAction } from 'react';

export interface ILead {
  location: ILocation;
  client: IClient;
  agent: {
    uuid: string;
    firstName: string;
    lastName: string;
    avatarUrl: string;
  };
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

export interface IClient {
  uuid: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface IPaginationData {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

export interface ILeadsContextProps {
  leads: ILead[];
  setLeads: Dispatch<SetStateAction<ILead[]>>;
  conversationsCount: number;
  setConversationsCount: Dispatch<SetStateAction<number>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  paginationData: IPaginationData;
  setPaginationData: Dispatch<SetStateAction<IPaginationData>>;
}
