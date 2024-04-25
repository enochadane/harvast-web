/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';

import { useSession } from 'next-auth/react';
import HomePageComponent from '@/components/home/HomePageComponent';
// import { useRouter } from 'next/navigation';
import Signin from '@/components/auth/Signin';

export default function Home() {
  // const router = useRouter();
  const { data } = useSession();
  // if (!data) {
  //   router.push('/auth');
  // }
  return !data ? <Signin /> : <HomePageComponent />;
}
