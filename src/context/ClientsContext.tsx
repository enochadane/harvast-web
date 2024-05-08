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

import { IClient, IClientsContextProps } from '@/types/clients';

export const ClientsContext = createContext<IClientsContextProps>({
  clients: [] as IClient[],
  setClients: () => {},
  clientsCount: 0,
  setClientsCount: () => {},
  loading: true,
  setLoading: () => {},
  filters: {
    page: 0,
    sortBy: '',
    sortOrder: 'ASC',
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
});

export const ClientsContextWrapper = (props: any) => {
  const [clients, setClients] = useState<IClient[]>([]);
  const [clientsCount, setClientsCount] = useState<number>(0);
  const [filters, setFilters] = useState({
    page: 0,
    sortBy: '',
    sortOrder: 'ASC',
  });
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  const createClient = async (clientData: any) => {
    const clientUuid = uuidv4();
    const response = await fetch(`${process.env.BACKEND_URL}/client`, {
      method: 'PUT',
      body: JSON.stringify({
        uuid: clientUuid,
        ...clientData,
        agentUuid: session?.uuid,
      }),
      headers: {
        'Content-Type': 'application/json',
        Authorization: session?.id_token as string,
      },
    });

    return { uuid: clientUuid };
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

  const sharedState: IClientsContextProps = useMemo(
    () => ({
      clients,
      clientsCount,
      loading,
      filters,
      setClients,
      setClientsCount,
      setLoading,
      setFilters,
      createClient,
      createLocation,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [clients, clientsCount, loading]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.id_token && session.uuid) {
          const response = await fetch(
            `${process.env.BACKEND_URL}/agent/${session?.uuid}/clients`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                Authorization: session?.id_token as string,
              },
            }
          );

          const data = await response.json();

          const clients = data.clients;
          setClients(clients);

          setClientsCount(clients.length);
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [session?.id_token, session?.uuid]);

  return (
    <ClientsContext.Provider value={sharedState}>
      {props.children}
    </ClientsContext.Provider>
  );
};

export const useClientsContext = () => {
  return useContext(ClientsContext);
};
