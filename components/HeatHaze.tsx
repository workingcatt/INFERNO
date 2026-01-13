import React, { useEffect, useState } from 'react';

interface SparkParticle {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  glow: string;
}

export const HeatHaze: React.FC = () => {
  const [particles, setParticles] = useState<SparkParticle[]>([]);

  useEffect(() => {
    // Generate small "spark" particles instead of long lines
    // Reference image shows small red dots/embers rising
    const count = 50;
    const newParticles: SparkParticle[] = [];
    
    for (let i = 0; i < count; i++) {
      const isRed = Math.random() > 0.3; // Mostly red/dark orange
      const color = isRed ? '#8b0000' : '#ff4500'; // Dark Red or Orange Red
      const glow = isRed ? '#ff0000' : '#ff8c00'; // Glow color
      
      newParticles.push({
        id: i,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 3 + 2, // Tiny dots: 2px to 5px
        duration: `${Math.random() * 2 + 2}s`, // 2s - 4s duration
        delay: `${Math.random() * 5}s`,
        color: color,
        glow: glow
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[5]">
      {/* Container aligned to bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[60vh] flex justify-center items-end mix-blend-screen">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute bottom-[-10px] rounded-full animate-spark-rise"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`, // Square/Circle shape, not long lines
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.glow}`, // Intense glow
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>
      
      {/* Subtle dark red fog at the very bottom to blend the sparks origin */}
      <div className="absolute bottom-0 left-0 w-full h-[15vh] bg-gradient-to-t from-red-900/40 to-transparent blur-xl pointer-events-none"></div>
    </div>
  );
};