import React, { useEffect, useState } from 'react';

type ErrorMessageProps = {
  message: string;
};

const capitalizeFirstLetter = (message: string) => {
  return message.charAt(0).toUpperCase() + message.slice(1);
};

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  const [vibrate, setVibrate] = useState(false);

  useEffect(() => {
    if (message) {
      setVibrate(true);
      const timeout = setTimeout(() => setVibrate(false), 3000);
      return () => clearTimeout(timeout);
    }
  }, [message]);

  return (
    <div
      className={`flex justify-center bg-red-100 text-red-700 py-1 px-2 rounded relative ${vibrate ? 'animate-vibrate' : ''}`}
      role="alert"
    >
      <span className="block sm:inline text-sm">
        {capitalizeFirstLetter(message)}
      </span>
    </div>
  );
};

export default ErrorMessage;
