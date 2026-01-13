import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react'; 

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => setVisible(true));
      // Lock body scroll for mobile safety
      document.body.style.overflow = 'hidden';
    } else {
      setVisible(false);
      document.body.style.overflow = '';
    }
    return () => {
        document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed top-0 left-0 w-full h-[100dvh] bg-glass-panel z-[100] transition-all duration-300 ease-out transform
        ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}
        overflow-y-auto overflow-x-hidden backdrop-blur-md
      `}
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {/* Sticky/Fixed Close Button Container */}
      <div className="fixed top-0 left-0 w-full flex justify-end p-4 md:p-8 z-[110] bg-gradient-to-b from-black/90 to-transparent pointer-events-none">
        <button 
          onClick={onClose}
          className="pointer-events-auto font-orbitron text-sm md:text-base text-gray-400 border border-gray-700 bg-black/80 backdrop-blur px-4 py-2 hover:text-primary-orange hover:border-primary-orange transition-colors uppercase flex items-center gap-2 shadow-lg rounded-sm"
        >
          Close <X size={18} />
        </button>
      </div>

      {/* Content Container with massive safe padding for mobile bottom bars */}
      <div className="w-full min-h-full px-4 pt-28 pb-48 md:p-12 md:pt-24">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="font-black-ops text-3xl md:text-5xl text-primary-orange border-l-4 md:border-l-8 border-primary-orange pl-6 mb-8 md:mb-12 drop-shadow-lg break-words whitespace-normal pr-8">
            {title}
          </h2>
          
          <div className="animate-[fadeIn_0.5s_ease-out_0.2s_both] w-full">
              {children}
          </div>
        </div>
      </div>
    </div>
  );
};