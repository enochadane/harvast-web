import { Dispatch, SetStateAction } from 'react';

export interface IChartContextProps {
  ytdData: any[];
  setYtdData: Dispatch<SetStateAction<any[]>>;
  mtdData: any[];
  setMtdData: Dispatch<SetStateAction<any[]>>;
  wtdData: any[];
  setWtdData: Dispatch<SetStateAction<any[]>>;
  customData: any[];
  setCustomData: Dispatch<SetStateAction<any[]>>;
  timeFrame: string;
  setTimeFrame: Dispatch<SetStateAction<string>>;
  startDate: Date;
  setStartDate: Dispatch<SetStateAction<Date>>;
  endDate: Date;
  setEndDate: Dispatch<SetStateAction<Date>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
}
