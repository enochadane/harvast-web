'use client';

import React from 'react';
import { BsFiletypeCsv } from 'react-icons/bs';

interface CsvUploadProps {
  onUpload: Function;
}

const CsvUploader = ({ onUpload }: CsvUploadProps) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    onUpload(selectedFile);
  };

  return (
    <div className="flex justify-center mt-8">
      <label htmlFor="csv-upload" className="cursor-pointer">
        <div className="flex items-center bg-black text-white py-2 px-4 space-x-5 rounded-lg shadow-md">
          <BsFiletypeCsv />
          <span>Select CSV File</span>
        </div>
      </label>
      <input
        id="csv-upload"
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleFileUpload}
      />
    </div>
  );
};

export default CsvUploader;
