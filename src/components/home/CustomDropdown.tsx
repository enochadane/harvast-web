/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from 'react';
import { Option } from '@/types/clients';

type CustomDropdownProps = {
  options: Option[];
  // eslint-disable-next-line no-unused-vars
  onSelect: (option: Option) => void;
};

const CustomDropdown = ({ options, onSelect }: CustomDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(options[0]);

  const dateFilterRef = useRef<HTMLDivElement>(null);

  const handleSelect = (option: Option) => {
    setSelectedOption(option);
    onSelect(option);
    setIsOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dateFilterRef.current &&
      !dateFilterRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dateFilterRef}>
      <button
        className="flex items-center px-2 py-2 space-x-2 border border-custom-gray-lighter-alt rounded-[4px]"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm font-medium">{selectedOption.text}</span>
        <span>
          <img src="/images/icons/caret-down.png" alt="dropdown icon" />
        </span>
      </button>
      {isOpen && (
        <div className="absolute left-0 xl:-left-28 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
          {options.map((option, index) => (
            <button
              key={index}
              className="w-full text-left px-4 py-2 hover:bg-gray-lighter"
              onClick={() => handleSelect(option)}
            >
              {option.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;
