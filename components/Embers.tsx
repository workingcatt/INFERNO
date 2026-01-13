import React, { useEffect, useState } from 'react';

interface EmberStyle {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
}

export const Embers: React.FC = () => {
  const [embers, setEmbers] = useState<EmberStyle[]>([]);

  useEffect(() => {
    // Generate static set of embers that loop infinitely with different delays
    // This simulates the continuous creation without constantly manipulating the DOM in React
    const count = 30;
    const newEmbers: EmberStyle[] = [];
    
    for (let i = 0; i < count; i++) {
      newEmbers.push({
        id: i,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 3 + 1,
        duration: `${Math.random() * 4 + 4}s`, // 4-8 seconds
        delay: `${Math.random() * 5}s`,
      });
    }
    setEmbers(newEmbers);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
      {embers.map((ember) => (
        <div
          key={ember.id}
          className="absolute bottom-[-10px] bg-primary-orange rounded-full shadow-[0_0_5px_#ff4500] animate-rise-up opacity-0"
          style={{
            left: ember.left,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            animationDuration: ember.duration,
            animationDelay: ember.delay,
          }}
        />
      ))}
    </div>
  );
};