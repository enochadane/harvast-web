/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { useSession } from 'next-auth/react';

import BookOfBusinessComponent from '@/components/book-of-business/BookOfBusinessComponent';
import Signin from '@/components/auth/Signin';

const BookOfBusiness = () => {
  const { data } = useSession();

  return !data ? <Signin /> : <BookOfBusinessComponent />;
};

export default BookOfBusiness;
