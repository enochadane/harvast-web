import { Dispatch, SetStateAction } from 'react';

export interface IProfile {
  uuid: string;
  status: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  businessName: string;
  address1: string;
  address2: string;
  city: string;
  province: string;
  postal: string;
  avatarUrl: string;
  jobTitle: string;
  createdAt: string;
  updatedAt: string;
  accountType: string;
  hasBugsee: boolean;
  hasMapClustering: any;
  lastActivityDate: Date;
  hexColor: string;
  realEstateId: string;
  modifiedBy: any;
  deviceId: string;
  deviceType: string;
  appVersion: string;
  forceUpdate: boolean;
  teams: ITeam[];
  licenseType: string;
}

export interface ITeam {
  uuid: string;
  teamName: string;
  description: string;
  phone: string;
  email: string;
  address1: string;
  address2: string;
  city: string;
  province: string;
  ownerAgentUuid: string;
  createdAt: string;
  updatedAt: string;
  AgencyUuid: string;
  agencyUuid: string;
  TeamAgents: ITeamAgent;
  memberCount: number;
  ownerLicenseType: string;
}

export interface ITeamAgent {
  teamUuid: string;
  agentUuid: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProfileContextProps {
  firstName: string;
  setFirstName: Dispatch<SetStateAction<string>>;
  lastName: string;
  setLastName: Dispatch<SetStateAction<string>>;
  imageURL: string;
  setImageURL: Dispatch<SetStateAction<string>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<any>>;
  subscriptionError: string | null;
  setSubscriptionError: Dispatch<SetStateAction<string | null>>;
}
