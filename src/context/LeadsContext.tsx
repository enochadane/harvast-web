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
import { countLeadsByInterest } from '@/utils/countLeadsByInterestLevel';

export const LeadsContext = createContext<ILeadsContextProps>({
  leads: [] as ILead[],
  setLeads: () => {},
  conversationsCount: 0,
  setConversationsCount: () => {},
  loading: true,
  setLoading: () => {},
  paginationData: {
    currentPage: 1,
    itemsPerPage: 10,
    totalItems: 10,
  },
  setPaginationData: () => {},
});

export const LeadsContextWrapper = (props: any) => {
  const [leads, setLeads] = useState<ILead[]>([]);
  const [conversationsCount, setConversationsCount] = useState<number>(0);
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
      conversationsCount,
      paginationData,
      loading,
      setLeads,
      setConversationsCount,
      setPaginationData,
      setLoading,
    }),
    [conversationsCount, leads, loading, paginationData]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.id_token && session.uuid) {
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

          const conversations = countLeadsByInterest(leads);
          setConversationsCount(conversations);

          setPaginationData({ ...paginationData, totalItems: leads.length });
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [paginationData, session?.id_token, session?.uuid]);

  return (
    <LeadsContext.Provider value={sharedState}>
      {props.children}
    </LeadsContext.Provider>
  );
};

export const useLeadsContext = () => {
  return useContext(LeadsContext);
};
