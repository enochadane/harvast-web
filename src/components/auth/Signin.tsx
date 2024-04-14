/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { signIn } from 'next-auth/react';

import PrimaryButton from '@components/common/PrimaryButton';

const Signin = () => {
  return (
    <div className="flex flex-col justify-center items-center h-[100vh] space-y-4 pb-12">
      <button className="flex justify-center">
        <div className="">
          <img
            src="/images/logo.png"
            alt="eye"
            height={250}
            className="w-full h-auto"
          />
        </div>
      </button>

      <div className="space-y-2">
        <div>
          <label className="text-custom-gray-700 font-medium text-sm">
            Email address
          </label>
          <input
            type="text"
            className="px-2 py-1 border rounded-md w-full text-custom-gray-500 outline-none"
            placeholder="Enter email address"
          />
        </div>

        <div>
          <label className="text-custom-gray-700 font-medium text-sm">
            Password
          </label>
          <div className="flex items-center rounded-md border w-full text-custom-gray-500 px-2 py-1 outline-none">
            <input
              type="text"
              className="bg-transparent focus:outline-none w-full"
              placeholder="Enter password"
            />
            <div className="w-4">
              <img
                src="/images/eye.png"
                alt="close-icon"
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
            onClick={() => signIn('cognito')}
          />
        </div>
      </div>
    </div>
  );
};

export default Signin;
