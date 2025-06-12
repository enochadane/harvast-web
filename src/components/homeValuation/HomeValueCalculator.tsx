import React, { useState } from 'react';

type HomeDetails = {
  latitude: number;
  longitude: number;
  squareFootage: number;
  lotSize: number;
  yearBuilt: number;
  neighborhoodPricePerSqFt: number;
  hasPool: boolean;
};

export default function HomeValueCalculator() {
  const [homeDetails, setHomeDetails] = useState<HomeDetails>({
    latitude: 37.7749, // Default to San Francisco, can be updated as needed
    longitude: -122.4194, // Default to San Francisco, can be updated as needed
    squareFootage: 1500,
    lotSize: 2000,
    yearBuilt: 2005,
    neighborhoodPricePerSqFt: 500, // Example default, needs to be accurate
    hasPool: false,
  });

  const [estimatedValue, setEstimatedValue] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setHomeDetails((prev) => ({
      ...prev,
      [name]: name === 'hasPool' ? e.target.checked : Number(value),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch('/api/calculate-home-value', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ homeDetails }),
    });

    const data = await response.json();
    console.log(data);
    setEstimatedValue(data.estimatedHomeValue);
  };

  return (
    <div className="max-w-lg mx-auto p-4 bg-white rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Home Value Estimator</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex space-x-4">
          <div className="w-1/2">
            <label
              htmlFor="latitude"
              className="block text-sm font-medium text-gray-700"
            >
              Latitude
            </label>
            <input
              type="number"
              step="0.000001"
              id="latitude"
              name="latitude"
              value={homeDetails.latitude}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <div className="w-1/2">
            <label
              htmlFor="longitude"
              className="block text-sm font-medium text-gray-700"
            >
              Longitude
            </label>
            <input
              type="number"
              step="0.000001"
              id="longitude"
              name="longitude"
              value={homeDetails.longitude}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <div className="w-1/2">
            <label
              htmlFor="squareFootage"
              className="block text-sm font-medium text-gray-700"
            >
              Square Footage
            </label>
            <input
              type="number"
              id="squareFootage"
              name="squareFootage"
              value={homeDetails.squareFootage}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <div className="w-1/2">
            <label
              htmlFor="lotSize"
              className="block text-sm font-medium text-gray-700"
            >
              Lot Size (sq ft)
            </label>
            <input
              type="number"
              id="lotSize"
              name="lotSize"
              value={homeDetails.lotSize}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <div className="w-1/2">
            <label
              htmlFor="yearBuilt"
              className="block text-sm font-medium text-gray-700"
            >
              Year Built
            </label>
            <input
              type="number"
              id="yearBuilt"
              name="yearBuilt"
              value={homeDetails.yearBuilt}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <div className="w-1/2">
            <label
              htmlFor="neighborhoodPricePerSqFt"
              className="block text-sm font-medium text-gray-700"
            >
              Neighborhood Price per Sq Ft ($)
            </label>
            <input
              type="number"
              id="neighborhoodPricePerSqFt"
              name="neighborhoodPricePerSqFt"
              value={homeDetails.neighborhoodPricePerSqFt}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="hasPool" className="inline-flex items-center">
            <input
              type="checkbox"
              id="hasPool"
              name="hasPool"
              checked={homeDetails.hasPool}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">
              Does the home have a pool?
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white font-bold py-2 px-4 rounded-md"
        >
          Estimate Value
        </button>
      </form>

      {estimatedValue !== null && (
        <div className="mt-4">
          <h3 className="text-lg font-medium">Estimated Home Value</h3>
          <p className="text-2xl text-green-600 font-bold">
            ${estimatedValue.toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
