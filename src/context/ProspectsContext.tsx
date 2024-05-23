'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useSession } from 'next-auth/react';

import { ICustomer } from '@/types/leads';
import { IFilter, IPaginationData } from '@/types/filter';
import { ICustomersContextProps } from '@/types/clients';

export const ProspectsContext = createContext<ICustomersContextProps>({
  customers: [] as ICustomer[],
  setCustomers: () => {},
  customersCount: 0,
  setCustomersCount: () => {},
  loading: true,
  setLoading: () => {},
  filters: {
    page: 0,
    pageSize: 10,
    sortBy: '',
    sort: 'ASC',
    search: '',
  },
  setFilters: () => {},
  paginationData: {
    currentPage: 0,
    itemsPerPage: 10,
    totalItems: 0,
  },
  setPaginationData: () => {},
});

export const ProspectsContextWrapper = (props: any) => {
  const [customers, setCustomers] = useState<ICustomer[]>([]);
  const [customersCount, setCustomersCount] = useState<number>(0);
  const [filters, setFilters] = useState<IFilter>({
    page: 0,
    pageSize: 10,
    sortBy: '',
    sort: 'ASC',
    search: '',
  });
  const [paginationData, setPaginationData] = useState<IPaginationData>({
    currentPage: 1,
    itemsPerPage: 0,
    totalItems: 0,
  });
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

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
    }),
    [customers, customersCount, filters, loading, paginationData]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.id_token && session.uuid) {
          const params = new URLSearchParams({
            page: filters.page.toString(),
            // pageSize: filters.pageSize.toString(),
            sortBy: filters.sortBy,
            sort: filters.sort,
            search: filters.search,
          });

          const response = await fetch(
            `${process.env.BACKEND_URL}/agent/${session?.uuid}/prospects?${params.toString()}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                Authorization: session?.id_token as string,
              },
            }
          );

          const data = await response.json();
          const { totalCount, prospects } = data;

          setCustomers(prospects);
          setCustomersCount(totalCount);

          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [
    filters.page,
    filters.pageSize,
    filters.search,
    filters.sort,
    filters.sortBy,
    session?.id_token,
    session?.uuid,
  ]);

  return (
    <ProspectsContext.Provider value={sharedState}>
      {props.children}
    </ProspectsContext.Provider>
  );
};

export const useProspectsContext = () => {
  return useContext(ProspectsContext);
};
