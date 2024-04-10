/* eslint-disable @next/next/no-img-element */
import React from 'react';

type PrimaryButtonProps = {
  label: string;
  onClick: () => void;
  className?: string;
  imageSrc?: string;
};

const PrimaryButton = ({
  label,
  className,
  imageSrc,
  onClick,
}: PrimaryButtonProps) => {
  const buttonClasses = `flex justify-center items-center bg-black px-5 rounded-3xl ${className}`;

  return (
    <div className="w-full">
      <button className={buttonClasses} onClick={onClick}>
        {imageSrc && <img src={imageSrc} alt="Button Icon" className="mr-2" />}
        <span>{label}</span>
      </button>
    </div>
  );
};

export default PrimaryButton;
