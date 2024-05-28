/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import PrimaryButton from '@components/common/PrimaryButton';

type TitlebarProps = {
  // eslint-disable-next-line no-unused-vars
  onContactsPopup: (open: boolean) => void;
};

const Titlebar = ({ onContactsPopup }: TitlebarProps) => {
  return (
    <div className="flex flex-col xl-2xl:flex-row justify-between xl-2xl:border-b space-y-5 xl-2xl:space-y-0 py-5 xl-2xl:py-0 xl-2xl:px-8">
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-8 border-b xl-2xl:border-none px-8 xl-2xl:px-0">
        <div className="flex items-center py-7">
          <h1 className="text-2xl font-medium">Book of Business</h1>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center sm:space-x-5 space-y-5 sm:space-y-0 px-8 xl-2xl:px-0">
        <div className="hidden xl-2xl:flex w-2 h-9 border-r-2"></div>

        <div>
          <PrimaryButton
            label="Add Contact"
            imageSrc="/images/icons/plus.png"
            className="rounded-md py-2 text-sm text-white font-medium"
            onClick={() => onContactsPopup(true)}
          />
        </div>
      </div>
    </div>
  );
};

export default Titlebar;
