/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { useSession } from 'next-auth/react';

import BookOfBusinessComponent from '@/components/book-of-business/BookOfBusinessComponent';
import Auth from '../auth/page';

const BookOfBusiness = () => {
  const { data } = useSession();

  return !data ? <Auth /> : <BookOfBusinessComponent />;
};

export default BookOfBusiness;
