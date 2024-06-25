'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { IChartContextProps, statsData } from '@/types/chart';
import { useSession } from 'next-auth/react';

export const ChartContext = createContext<IChartContextProps>({
  allTimeData: {
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  },
  setAllTimeData: () => {},
  ytdData: {
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  },
  setYtdData: () => {},
  mtdData: {
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  },
  setMtdData: () => {},
  wtdData: {
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  },
  setWtdData: () => {},
  customData: {
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  },
  setCustomData: () => {},
  timeFrame: '',
  setTimeFrame: () => {},
  startDate: new Date(),
  setStartDate: () => {},
  endDate: new Date(),
  setEndDate: () => {},
  loading: true,
  setLoading: () => {},
});

export const ChartContextWrapper = (props: any) => {
  const [allTimeData, setAllTimeData] = useState<statsData>({
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  });
  const [ytdData, setYtdData] = useState<statsData>({
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  });
  const [mtdData, setMtdData] = useState<statsData>({
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  });
  const [wtdData, setWtdData] = useState<statsData>({
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  });
  const [customData, setCustomData] = useState<statsData>({
    totalLeads: 0,
    totalConversations: 0,
    averageLeadGen: 0,
    data: [],
  });
  const [timeFrame, setTimeFrame] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  const sharedState: IChartContextProps = useMemo(
    () => ({
      allTimeData,
      ytdData,
      mtdData,
      wtdData,
      customData,
      timeFrame,
      startDate,
      endDate,
      loading,
      setAllTimeData,
      setYtdData,
      setMtdData,
      setWtdData,
      setCustomData,
      setTimeFrame,
      setStartDate,
      setEndDate,
      setLoading,
    }),
    [
      allTimeData,
      customData,
      endDate,
      loading,
      mtdData,
      startDate,
      timeFrame,
      wtdData,
      ytdData,
    ]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.id_token) {
          const params = new URLSearchParams({
            timeFrame: timeFrame,
            startDate: startDate.toString(),
            endDate: endDate.toString(),
          });

          const response = await fetch(
            `${process.env.BACKEND_URL}/agent/lead-generation-stats?${params.toString()}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                Authorization: session.id_token,
              },
            }
          );

          const data = await response.json();
          const { allTime, ytd, mtd, wtd, custom } = data;
          setAllTimeData(allTime);
          setYtdData(ytd);
          setMtdData(mtd);
          setWtdData(wtd);
          setCustomData(custom);

          setLoading(false);
        }
      } catch (error) {
        console.log('Failed to fetch chart data: ', error);
      }
    };

    fetchData();
  }, [endDate, session?.id_token, startDate, timeFrame]);

  return (
    <ChartContext.Provider value={sharedState}>
      {props.children}
    </ChartContext.Provider>
  );
};

export const useChartContext = () => {
  return useContext(ChartContext);
};
