/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';

import HomePageComponent from '@/components/home/HomePageComponent';
import Signin from '@/components/auth/Signin';

export default function Home() {
  const { data } = useSession();

  useEffect(() => {
    // eslint-disable-next-line no-undef
    let timer: string | number | NodeJS.Timeout | undefined;
    if (data) {
      timer = setTimeout(() => {
        signOut();
      }, 3600 * 1000);
    }

    return () => clearTimeout(timer);
  }, [data]);

  return !data ? <Signin /> : <HomePageComponent />;
}
