'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useSession } from 'next-auth/react';

import { ICustomer, ILeadsContextProps } from '@/types/leads';
import { countLeadsByInterest } from '@/utils/countLeadsByInterestLevel';
import { filterLeads } from '@/utils/filterLeads';
import { IPaginationData } from '@/types/filter';

export const LeadsContext = createContext<ILeadsContextProps>({
  leads: [] as ICustomer[],
  setLeads: () => {},
  leadsCount: 0,
  setLeadsCount: () => {},
  clientsCount: 0,
  setClientsCount: () => {},
  conversationsCount: 0,
  setConversationsCount: () => {},
  loading: true,
  setLoading: () => {},
  paginationData: {
    currentPage: 0,
    itemsPerPage: 10,
    totalItems: 0,
  },
  setPaginationData: () => {},
});

export const LeadsContextWrapper = (props: any) => {
  const [leads, setLeads] = useState<ICustomer[]>([]);
  const [leadsCount, setLeadsCount] = useState<number>(0);
  const [clientsCount, setClientsCount] = useState<number>(0);
  const [conversationsCount, setConversationsCount] = useState<number>(0);
  const [paginationData, setPaginationData] = useState<IPaginationData>({
    currentPage: 1,
    itemsPerPage: 0,
    totalItems: 0,
  });
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  const sharedState: ILeadsContextProps = useMemo(
    () => ({
      leads,
      leadsCount,
      clientsCount,
      conversationsCount,
      paginationData,
      loading,
      setLeads,
      setLeadsCount,
      setClientsCount,
      setConversationsCount,
      setPaginationData,
      setLoading,
    }),
    [
      clientsCount,
      conversationsCount,
      leads,
      leadsCount,
      loading,
      paginationData,
    ]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.id_token && session.uuid) {
          const response = await fetch(
            `${process.env.BACKEND_URL}/leads/${session?.uuid}?by=agent`,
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
          setLeadsCount(leads.length);

          const clients = filterLeads(leads, 'clients');
          setClientsCount(clients.length);

          const conversations = countLeadsByInterest(leads);
          setConversationsCount(conversations);

          setLoading(false);
        }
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
