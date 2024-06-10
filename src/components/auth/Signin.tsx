/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';

import PrimaryButton from '@components/common/PrimaryButton';

const Signin = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSignIn = async () => {
    signIn('credentials', {
      phone: phoneNumber,
      password,
      callbackUrl: process.env.NEXTAUTH_URL,
      redirect: false,
    });
  };

  return (
    <div className="flex flex-col justify-center items-center h-[100vh]">
      <div className="flex flex-col justify-center items-center h-[100vh] space-y-12 pb-12">
        <button className="flex justify-center">
          <div className="">
            <img
              src="/images/logo.png"
              alt="logo"
              height={250}
              className="w-full h-auto"
            />
          </div>
        </button>

        <div className="space-y-2 w-full">
          <div>
            <label className="text-custom-gray-700 font-medium text-sm">
              Phone number
            </label>
            <input
              type="text"
              className="px-2 py-1 border rounded-md w-full text-custom-gray-500 outline-none"
              placeholder="Enter phone number"
              onChange={handlePhoneNumberChange}
            />
          </div>

          <div>
            <label className="text-custom-gray-700 font-medium text-sm">
              Password
            </label>
            <div className="flex items-center rounded-md border w-full text-custom-gray-500 px-2 py-1 outline-none">
              <input
                type="password"
                className="bg-transparent focus:outline-none w-full"
                placeholder="Enter password"
                onChange={handlePasswordChange}
              />
              <div className="w-4">
                <img
                  src="/images/icons/eye.png"
                  alt="eye"
                  width={0}
                  height={0}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <p className="text-sm text-custom-gray-600">Forgot password?</p>
          </div>

          <div className="pt-8">
            <PrimaryButton
              label="Sign in"
              className="w-full py-3 text-white font-semibold"
              onClick={handleSignIn}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signin;
