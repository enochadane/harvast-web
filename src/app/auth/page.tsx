'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

import Signin from '@/components/auth/Signin';

const Auth = () => {
  const router = useRouter();
  const { data } = useSession();

  return !data ? <Signin /> : router.push('/');
};

export default Auth;
