/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';

const Titlebar = () => {
  return (
    <div className="flex justify-between border-b px-8">
      <div className="flex items-center py-5">
        <h1 className="text-2xl font-medium">Home</h1>
      </div>
    </div>
  );
};

export default Titlebar;
