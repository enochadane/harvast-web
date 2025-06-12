import React, { useState, useEffect } from 'react';
import { BsCalculator } from 'react-icons/bs';

type FloatingButtonProps = {
  onClick: () => void;
};

const FloatingButton = ({ onClick }: FloatingButtonProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        // Scrolling down
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 bg-black text-white p-4 rounded-full shadow-md text-sm font-semibold flex items-center space-x-2 transition-all transform ${
        isVisible ? 'translate-y-0 w-44' : 'translate-y-20 w-12'
      }`}
      style={{
        transition: 'transform 0.3s ease-in-out, width 0.3s ease-in-out',
      }}
    >
      <BsCalculator size={20} />
      {isVisible && <span>Value Calculator</span>}
    </button>
  );
};

export default FloatingButton;
