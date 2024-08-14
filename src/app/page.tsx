/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import HomePageComponent from '@/components/home/HomePageComponent';
import Signin from '@/components/auth/Signin';
import { useProfileContext } from '@/context/ProfileContext';

export default function Home() {
  const { subscriptionError, setSubscriptionError } = useProfileContext();
  const router = useRouter();
  const { data } = useSession();

  useEffect(() => {
    if (subscriptionError) {
      toast.info(`${subscriptionError}`, {
        position: 'bottom-left',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
        onClose: () => setSubscriptionError(null),
        style: {
          minWidth: '600px',
          maxWidth: '1000px',
          whiteSpace: 'pre-wrap',
          wordWrap: 'break-word',
        },
      });
    }
  }, [setSubscriptionError, subscriptionError]);

  useEffect(() => {
    // eslint-disable-next-line no-undef
    let timer: string | number | NodeJS.Timeout | undefined;
    if (data) {
      timer = setTimeout(() => {
        signOut();
        router.push('/auth');
      }, 3600 * 1000);
    }

    return () => clearTimeout(timer);
  }, [data]);

  return (
    <div>
      {!data ? <Signin /> : <HomePageComponent />}
      <ToastContainer />
    </div>
  );
}
