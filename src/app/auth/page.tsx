import React from 'react';
import Signin from '@/components/auth/Signin';

const Auth = () => {
  return (
    <div className="flex flex-col justify-center items-center h-[100vh] space-y-4 pb-12">
      <Signin />
    </div>
  );
};

export default Auth;
