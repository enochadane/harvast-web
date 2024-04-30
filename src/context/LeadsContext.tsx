'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useSession } from 'next-auth/react';

import { ILead, ILeadsContextProps, IPaginationData } from '@/types/leads';

export const LeadsContext = createContext<ILeadsContextProps>({
  leads: [] as ILead[],
  setLeads: () => {},
  loading: true,
  setLoading: () => {},
  paginationData: {
    currentPage: 0,
    itemsPerPage: 0,
    totalItems: 0,
  },
  setPaginationData: () => {},
});

export const LeadsContextWrapper = (props: any) => {
  const [leads, setLeads] = useState<ILead[]>([]);
  const [paginationData, setPaginationData] = useState<IPaginationData>({
    currentPage: 0,
    itemsPerPage: 0,
    totalItems: 0,
  });
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  const sharedState: ILeadsContextProps = useMemo(
    () => ({
      leads,
      paginationData,
      loading,
      setLeads,
      setPaginationData,
      setLoading,
    }),
    [leads, loading, paginationData]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://app.dev-api.qanvass.net/dev/leads/${session?.uuid}?by=agent`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: session?.id_token as string,
            },
          }
        );

        const data = await response.json();

        const leads = data.leads;
        setLeads(leads);
        setPaginationData({ ...paginationData, totalItems: leads.length });
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [session?.id_token, session?.uuid]);

  return (
    <LeadsContext.Provider value={sharedState}>
      {props.children}
    </LeadsContext.Provider>
  );
};

export const useLeadsContext = () => {
  return useContext(LeadsContext);
};
