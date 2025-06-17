'use client';

import React, { useEffect, useRef, useState } from 'react';
import Papa from 'papaparse';

import CsvUploader from '@components/book-of-business/CsvUploader';
import { useClientsContext } from '@/context/ClientsContext';

type ImportContactsProps = {
  // eslint-disable-next-line no-unused-vars
  onContactsPopup: (open: boolean) => void;
};

const ImportContacts = ({ onContactsPopup }: ImportContactsProps) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [parsedCSV, setParsedCSV] = useState({
    meta: {},
    data: [] as any,
    errors: [] as unknown,
  });
  const [columnMapping, setColumnMapping] = useState<{
    firstName: string;
    lastName: string;
    fullName: string;
    phone: string;
    email: string;
    address1: string;
    address2: string;
    postal: string;
    city: string;
    province: string;
    country: string;
    notes: string;
    linkedin: string;
    instagram: string;
    x: string;
    facebook: string;
  }>({
    firstName: 'First Name',
    lastName: 'Last Name',
    fullName: 'Full Name',
    phone: 'Phone',
    email: 'Email',
    address1: 'Address 1',
    address2: 'Address 2',
    postal: 'Postal',
    city: 'City',
    province: 'Province',
    country: 'Country',
    notes: 'Notes',
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
    x: 'x',
    facebook: 'Facebook',
  });
  const [csvColumns, setCsvColumns] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const popupRef = useRef(null);

  const { createClient, createLocation } = useClientsContext();

  const handleCSVUpload = async (file: File) => {
    if (file) {
      setFile(file);
    }

    setLoading(true);

    Papa.parse(file, {
      complete: async (result) => {
        setParsedCSV(result);
        const columns = result.meta.fields || [];
        setCsvColumns(columns);

        setLoading(false);
      },
      header: true,
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !(popupRef.current as any).contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.contacts-popup')
      ) {
        onContactsPopup(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [popupRef]);

  const handleSubmit = async () => {
    setLoading(true);

    const transformedData = parsedCSV?.data.map((row: any) => {
      // Helper function to get value only if it exists
      const getValue = (field: string) => {
        const val = row[columnMapping[field as keyof typeof columnMapping]];
        return val ? val.trim() : undefined;
      };

      return {
        ...(getValue('firstName') && { firstName: getValue('firstName') }),
        ...(getValue('lastName') && { lastName: getValue('lastName') }),
        ...(getValue('fullName') && { fullName: getValue('fullName') }),
        ...(getValue('phone') && { phone: getValue('phone') }),
        ...(getValue('email') && { email: getValue('email') }),
        ...(getValue('address1') && { address1: getValue('address1') }),
        ...(getValue('address2') && { address2: getValue('address2') }),
        ...(getValue('postal') && { postal: getValue('postal') }),
        ...(getValue('city') && { city: getValue('city') }),
        ...(getValue('province') && { province: getValue('province') }),
        ...(getValue('country') && { country: getValue('country') }),
        ...(getValue('notes') && { notes: getValue('notes') }),
        ...(getValue('linkedin') && { linkedin: getValue('linkedin') }),
        ...(getValue('instagram') && { instagram: getValue('instagram') }),
        ...(getValue('x') && { x: getValue('x') }),
        ...(getValue('facebook') && { facebook: getValue('facebook') }),
      };
    });

    try {
      if (createClient && createLocation) {
        for (const clientData of transformedData) {
          const clientPayload: Record<string, any> = {};

          if (clientData.firstName)
            clientPayload.firstName = clientData.firstName;
          if (clientData.lastName) clientPayload.lastName = clientData.lastName;
          if (clientData.fullName) clientPayload.fullName = clientData.fullName;
          if (clientData.phone) clientPayload.phone = clientData.phone;
          if (clientData.email) clientPayload.email = clientData.email;

          const socials = [];
          if (clientData.linkedin) {
            socials.push({ platform: 'LinkedIn', handle: clientData.linkedin });
          }
          if (clientData.instagram) {
            socials.push({
              platform: 'Instagram',
              handle: clientData.instagram,
            });
          }
          if (clientData.x) {
            socials.push({ platform: 'X', handle: clientData.x });
          }
          if (clientData.facebook) {
            socials.push({ platform: 'Facebook', handle: clientData.facebook });
          }

          if (socials.length > 0) {
            clientPayload.socials = socials;
          }

          const clientResponse = await createClient(clientPayload);

          const clientUuid = clientResponse.uuid;

          const { success } = await createLocation({
            clientUuid,
            address1: clientData.address1,
            address2: clientData.address2,
            postal: clientData.postal,
            city: clientData.city,
            province: clientData.province,
            country: clientData.country,
            notes: clientData.notes,
          });

          if (success) {
            onContactsPopup(false);
          }
        }
      }
    } catch (error) {
      console.error('Error importing clients:', error);
      setErrorMessage((error as any).message);
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-gray-light bg-opacity-70">
      <div className="bg-white p-20 rounded-lg contacts-popup" ref={popupRef}>
        <h1 className="text-2xl font-bold mb-8 text-center">Import Contacts</h1>

        {!loading && (
          <>
            <CsvUploader onUpload={handleCSVUpload} />
            {file && (
              <div className="flex flex-col items-center overflow-y-auto max-h-[calc(100vh-250px)]">
                <div className="mt-4 space-y-4">
                  <label className="text-xl">Column Mapping</label>
                  <div className="flex flex-col space-y-4">
                    {Object.entries(columnMapping).map(([key, value]) => (
                      <div key={key} className="flex justify-between space-x-4">
                        <p>{key}:</p>
                        <select
                          value={value}
                          onChange={(e) => {
                            setColumnMapping({
                              ...columnMapping,
                              [key]: e.target.value,
                            });
                          }}
                          className="outline-none w-48 md:w-60 py-1"
                        >
                          <option value="">None</option>
                          {csvColumns.map((column) => (
                            <option key={column} value={column} className="">
                              {column}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  className="bg-black text-white text-lg py-2 px-8 mt-8 rounded-lg"
                >
                  Upload CSV
                </button>
              </div>
            )}
            {errorMessage && (
              <p className="text-red-500 mt-4">{errorMessage}</p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ImportContacts;
