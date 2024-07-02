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

import { ICustomersContextProps } from '@/types/clients';
import { IFilter, IPaginationData } from '@/types/filter';
import { ICustomer } from '@/types/leads';

export const ContactsContext = createContext<ICustomersContextProps>({
  customers: [] as ICustomer[],
  setCustomers: () => {},
  customersCount: 0,
  setCustomersCount: () => {},
  doorKnockCount: 0,
  setDoorKnockCount: () => {},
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
  paginationData: {
    currentPage: 0,
    itemsPerPage: 50,
    totalItems: 0,
  },
  setPaginationData: () => {},
});

export const ContactsContextWrapper = (props: any) => {
  const [customers, setCustomers] = useState<ICustomer[]>([]);
  const [customersCount, setCustomersCount] = useState<number>(0);
  const [doorKnockCount, setDoorKnockCount] = useState<number>(0);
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

  const sharedState: ICustomersContextProps = useMemo(
    () => ({
      customers,
      customersCount,
      doorKnockCount,
      loading,
      filters,
      paginationData,
      setCustomers,
      setCustomersCount,
      setDoorKnockCount,
      setLoading,
      setFilters,
      setPaginationData,
    }),
    [
      customers,
      customersCount,
      doorKnockCount,
      filters,
      loading,
      paginationData,
    ]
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
            leadTemperature: filters.leadTemperature || '',
            interestLevel: filters.interestLevel || '',
          });

          const response = await fetch(
            `${process.env.BACKEND_URL}/agent/${session?.uuid}/contacts?${params.toString()}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                Authorization: session?.id_token as string,
              },
            }
          );

          const data = await response.json();

          const { doorKnockCount, totalCount, contacts } = data;
          setCustomers(contacts);
          setCustomersCount(totalCount);
          setDoorKnockCount(doorKnockCount);

          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [filters, session?.id_token, session?.uuid]);

  return (
    <ContactsContext.Provider value={sharedState}>
      {props.children}
    </ContactsContext.Provider>
  );
};

export const useContactsContext = () => {
  return useContext(ContactsContext);
};
