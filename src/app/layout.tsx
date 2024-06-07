import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

import SessionWrapper from '@/components/SessionProvider';
import { ProfileContextWrapper } from '@/context/ProfileContext';
import { LeadsContextWrapper } from '@/context/LeadsContext';
import { ClientsContextWrapper } from '@/context/ClientsContext';
import { ContactsContextWrapper } from '@/context/ContactsContext';
import { ChartContextWrapper } from '@/context/ChartContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Harvast Web',
  description: 'Harvast web',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SessionWrapper>
      <html lang="en">
        <ProfileContextWrapper>
          <LeadsContextWrapper>
            <ContactsContextWrapper>
              <ClientsContextWrapper>
                <ChartContextWrapper>
                  <body className={`h-[100vh] ${inter.className}`}>
                    {children}
                  </body>
                </ChartContextWrapper>
              </ClientsContextWrapper>
            </ContactsContextWrapper>
          </LeadsContextWrapper>
        </ProfileContextWrapper>
      </html>
    </SessionWrapper>
  );
}
