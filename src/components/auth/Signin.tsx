/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import PrimaryButton from '@components/common/PrimaryButton';
import ErrorMessage from '../common/ErrorMessage';

const Signin = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<null | string>(null);

  const handlePhoneNumberChange = (phone: string) => {
    setPhoneNumber(`+${phone}`);
    setErrorMessage(null);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setErrorMessage(null);
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSignIn = async () => {
    const res = await signIn('credentials', {
      phone: phoneNumber,
      password,
      redirect: false,
    });

    if (res?.error) {
      setErrorMessage(res?.error);
    }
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
          <div>{errorMessage && <ErrorMessage message={errorMessage} />}</div>

          <div>
            <label className="text-custom-gray-700 font-medium text-sm">
              Phone number
            </label>
            <PhoneInput
              country={'us'}
              value={phoneNumber}
              onChange={handlePhoneNumberChange}
              inputStyle={{
                width: '100%',
                padding: '8px 40px',
                borderRadius: '4px',
                border: '1px solid #ccc',
                outline: 'none',
                color: '#555',
              }}
              containerStyle={{ width: '100%' }}
              dropdownStyle={{ color: '#555' }}
              inputProps={{
                name: 'phone',
                required: true,
                autoFocus: true,
              }}
            />
          </div>

          <div>
            <label className="text-custom-gray-700 font-medium text-sm">
              Password
            </label>
            <div className="flex items-center rounded-md border w-full text-custom-gray-500 px-2 py-1 outline-none">
              <input
                type={showPassword ? 'text' : 'password'}
                className="bg-transparent focus:outline-none w-full"
                placeholder="Enter password"
                onChange={handlePasswordChange}
              />
              <button className="w-4" onClick={handleShowPassword}>
                <img
                  src="/images/icons/eye.png"
                  alt="eye"
                  width={0}
                  height={0}
                  className="w-full h-auto"
                />
              </button>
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
