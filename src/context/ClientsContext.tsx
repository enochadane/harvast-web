/* eslint-disable no-unused-vars */
'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useSession } from 'next-auth/react';
import { v4 as uuidv4 } from 'uuid';

import { ICustomersContextProps } from '@/types/clients';
import { IFilter, IPaginationData } from '@/types/filter';
import { ICustomer } from '@/types/leads';

export const ClientsContext = createContext<ICustomersContextProps>({
  customers: [] as ICustomer[],
  setCustomers: () => {},
  customersCount: 0,
  setCustomersCount: () => {},
  loading: true,
  setLoading: () => {},
  filters: {
    page: 0,
    pageSize: 50,
    sortBy: '',
    sort: 'ASC',
    search: '',
  },
  setFilters: () => {},
  createClient: async (clientData: any) => {
    return {
      uuid: '',
    };
  },
  createLocation: async (locationData: any) => {
    return {
      success: false,
    };
  },
  paginationData: {
    currentPage: 0,
    itemsPerPage: 50,
    totalItems: 0,
  },
  setPaginationData: () => {},
});

export const ClientsContextWrapper = (props: any) => {
  const [customers, setCustomers] = useState<ICustomer[]>([]);
  const [customersCount, setCustomersCount] = useState<number>(0);
  const [filters, setFilters] = useState<IFilter>({
    page: 0,
    pageSize: 50,
    sortBy: '',
    sort: 'ASC',
    search: '',
  });
  const [paginationData, setPaginationData] = useState<IPaginationData>({
    currentPage: 1,
    itemsPerPage: 50,
    totalItems: 0,
  });
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  const createClient = async (clientData: any) => {
    const clientUuid = uuidv4();
    try {
      const response = await fetch(`${process.env.BACKEND_URL}/client`, {
        method: 'PUT',
        body: JSON.stringify({
          uuid: clientUuid,
          ...clientData,
          agentUuid: session?.uuid,
          clientType: 'Imported',
          leadSource: 'Web Import',
        }),
        headers: {
          'Content-Type': 'application/json',
          Authorization: session?.id_token as string,
        },
      });

      return { uuid: clientUuid };
    } catch (error) {
      console.error('Error creating client:', error);
      return { uuid: '' };
    }
  };

  const createLocation = async (locationData: any) => {
    const response = await fetch(`${process.env.BACKEND_URL}/location`, {
      method: 'PUT',
      body: JSON.stringify({ ...locationData, agentUuid: session?.uuid }),
      headers: {
        'Content-Type': 'application/json',
        Authorization: session?.id_token as string,
      },
    });

    return { success: response.ok };
  };

  const sharedState: ICustomersContextProps = useMemo(
    () => ({
      customers,
      customersCount,
      loading,
      filters,
      paginationData,
      setCustomers,
      setCustomersCount,
      setLoading,
      setFilters,
      setPaginationData,
      createClient,
      createLocation,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [customers, customersCount, filters, loading, paginationData]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.id_token && session.uuid) {
          const params = new URLSearchParams({
            page: filters.page.toString(),
            pageSize: filters.pageSize.toString(),
            sortBy: filters.sortBy,
            sort: filters.sort,
            search: filters.search,
            signed: '1',
            leadTemperature: filters.leadTemperature || '',
            interestLevel: filters.interestLevel || '',
          });

          const response = await fetch(
            `${process.env.BACKEND_URL}/agent/${session?.uuid}/clients?${params.toString()}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                Authorization: session?.id_token as string,
              },
            }
          );

          const data = await response.json();

          const { totalCount, clients } = data;
          setCustomers(clients);

          setCustomersCount(totalCount);
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [filters, session?.id_token, session?.uuid]);

  return (
    <ClientsContext.Provider value={sharedState}>
      {props.children}
    </ClientsContext.Provider>
  );
};

export const useClientsContext = () => {
  return useContext(ClientsContext);
};
