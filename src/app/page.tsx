/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { useSession } from 'next-auth/react';

import HomePageComponent from '@/components/home/HomePageComponent';
import Auth from './auth/page';

export default function Home() {
  const { data } = useSession();

  return !data ? <Auth /> : <HomePageComponent />;
}
