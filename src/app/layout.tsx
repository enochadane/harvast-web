import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

import SessionWrapper from '@/components/SessionProvider';
import { ProfileContextWrapper } from '@/context/ProfileContext';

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
          <body className={`h-[100vh] ${inter.className}`}>{children}</body>
        </ProfileContextWrapper>
      </html>
    </SessionWrapper>
  );
}
