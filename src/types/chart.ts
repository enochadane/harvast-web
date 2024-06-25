import { Dispatch, SetStateAction } from 'react';

export type statsData = {
  totalLeads: number;
  totalConversations: number;
  averageLeadGen: number;
  data: [];
};

export interface IChartContextProps {
  allTimeData: statsData;
  setAllTimeData: Dispatch<SetStateAction<statsData>>;
  ytdData: statsData;
  setYtdData: Dispatch<SetStateAction<statsData>>;
  mtdData: statsData;
  setMtdData: Dispatch<SetStateAction<statsData>>;
  wtdData: statsData;
  setWtdData: Dispatch<SetStateAction<statsData>>;
  customData: statsData;
  setCustomData: Dispatch<SetStateAction<statsData>>;
  timeFrame: string;
  setTimeFrame: Dispatch<SetStateAction<string>>;
  startDate: Date;
  setStartDate: Dispatch<SetStateAction<Date>>;
  endDate: Date;
  setEndDate: Dispatch<SetStateAction<Date>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
}
