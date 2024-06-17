'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { IChartContextProps } from '@/types/chart';
import { useSession } from 'next-auth/react';

export const ChartContext = createContext<IChartContextProps>({
  ytdData: [],
  setYtdData: () => {},
  mtdData: [],
  setMtdData: () => {},
  wtdData: [],
  setWtdData: () => {},
  customData: [],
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
  const [ytdData, setYtdData] = useState<any[]>([]);
  const [mtdData, setMtdData] = useState<any[]>([]);
  const [wtdData, setWtdData] = useState<any[]>([]);
  const [customData, setCustomData] = useState<any[]>([]);
  const [timeFrame, setTimeFrame] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  const sharedState: IChartContextProps = useMemo(
    () => ({
      ytdData,
      mtdData,
      wtdData,
      customData,
      timeFrame,
      startDate,
      endDate,
      loading,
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
          console.log(data, 'data');
          const { ytd, mtd, wtd, custom } = data;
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
