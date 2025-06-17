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
    <div className="flex flex-row justify-between items-center border-b px-8 lg:pr-16">
      <div className="flex items-center py-7">
        <h1 className="text-lg lg:text-2xl font-medium">Book of Business</h1>
      </div>

      <div>
        <PrimaryButton
          label="Import Contacts"
          imageSrc="/images/icons/plus.png"
          className="rounded-md py-2 text-sm text-white font-medium"
          onClick={() => onContactsPopup(true)}
        />
      </div>
    </div>
  );
};

export default Titlebar;
