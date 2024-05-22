import { ClientsContextWrapper } from '@/context/ClientsContext';
import { ContactsContextWrapper } from '@/context/ContactsContext';
import { FilterContextWrapper } from '@/context/FilterContext';
import { ProspectsContextWrapper } from '@/context/ProspectsContext';
import React from 'react';

const BoBLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <FilterContextWrapper>
      <ContactsContextWrapper>
        <ClientsContextWrapper>
          <ProspectsContextWrapper>{children}</ProspectsContextWrapper>
        </ClientsContextWrapper>
      </ContactsContextWrapper>
    </FilterContextWrapper>
  );
};

export default BoBLayout;
