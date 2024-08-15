/* eslint-disable no-undef */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

import HomePageComponent from '@/components/home/HomePageComponent';
import Signin from '@/components/auth/Signin';

export default function Home() {
  const router = useRouter();
  const { data } = useSession();

  useEffect(() => {
    let timer: string | number | NodeJS.Timeout | undefined;
    if (data) {
      timer = setTimeout(() => {
        signOut();
        router.push('/auth');
      }, 3600 * 1000);
    }

    return () => clearTimeout(timer);
  }, [data]);

  return <div>{!data ? <Signin /> : <HomePageComponent />}</div>;
}
