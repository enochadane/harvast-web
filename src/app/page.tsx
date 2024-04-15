/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

import HomePageComponent from '@/components/home/HomePageComponent';

export default function Home() {
  const router = useRouter();
  const { data } = useSession();

  if (!data) {
    router.push('/auth');
  }

  return <HomePageComponent />;
}
