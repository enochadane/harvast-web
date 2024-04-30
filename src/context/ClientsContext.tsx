'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useSession } from 'next-auth/react';

import { IClient, IClientsContextProps } from '@/types/clients';

export const ClientsContext = createContext<IClientsContextProps>({
  clients: [] as IClient[],
  setClients: () => {},
  clientsCount: 0,
  setClientsCount: () => {},
  loading: true,
  setLoading: () => {},
});

export const ClientsContextWrapper = (props: any) => {
  const [clients, setClients] = useState<IClient[]>([]);
  const [clientsCount, setClientsCount] = useState<number>(0);

  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  const sharedState: IClientsContextProps = useMemo(
    () => ({
      clients,
      clientsCount,
      loading,
      setClients,
      setClientsCount,
      setLoading,
    }),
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
