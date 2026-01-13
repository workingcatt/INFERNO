import React, { useState, useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Volume1, Disc, AlertTriangle, Power, RefreshCw, Minimize2, Maximize2 } from 'lucide-react';

export interface MusicPlayerHandle {
  play: () => Promise<void>;
}

interface MusicPlayerProps {
  visible: boolean; // Controls UI visibility
}

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(({ visible }, ref) => {
  // States: 'idle', 'loading', 'playing', 'paused', 'blocked', 'error'
  const [playStatus, setPlayStatus] = useState<'idle' | 'loading' | 'playing' | 'paused' | 'blocked' | 'error'>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5); 
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // SINGLE TRACK CONFIGURATION
  const TRACK = {
    url: "https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d2.mp3",
    title: "PROTOCOL: INFERNO",
    artist: "CYBER UNIT",
    genre: "HIGH SPEED ROCK"
  };

  useImperativeHandle(ref, () => ({
    play: async () => {
      if (!audioRef.current) return;
      try {
        setPlayStatus('loading');
        audioRef.current.volume = isMuted ? 0 : volume;
        
        if (playStatus === 'error') {
            audioRef.current.load();
        }

        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
            await playPromise;
            setPlayStatus('playing');
        }
      } catch (err) {
        console.warn("Auto-playback blocked or failed:", err);
        setPlayStatus('blocked');
      }
    }
  }));

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = async (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!audioRef.current) return;
    
    if (playStatus === 'error' || playStatus === 'blocked') {
        setPlayStatus('loading');
        audioRef.current.load();
        try {
            await audioRef.current.play();
            setPlayStatus('playing');
        } catch (e) {
            console.error("Manual retry failed:", e);
            setPlayStatus('blocked');
        }
        return;
    }

    if (playStatus === 'playing') {
      audioRef.current.pause();
      setPlayStatus('paused');
    } else {
      try {
        await audioRef.current.play();
        setPlayStatus('playing');
      } catch (e) {
        setPlayStatus('blocked');
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const handleAudioError = (e: any) => {
    console.error("Audio Error Event:", e);
    if (playStatus !== 'idle') {
        setPlayStatus('error');
    }
  };

  const handleEnded = () => {
      if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(() => setPlayStatus('paused'));
      }
  };

  const getStatusText = () => {
      switch(playStatus) {
          case 'playing': return `재생 중 // ${TRACK.genre}`;
          case 'paused': return '시스템 일시정지';
          case 'loading': return '초기화 중...';
          case 'blocked': return '클릭하여 시작';
          case 'error': return '신호 없음 // 재시도';
          default: return '대기 중';
      }
  };

  // Always keep audio element mounted
  const audioEl = (
      <audio 
        ref={audioRef} 
        src={TRACK.url}
        loop 
        preload="auto"
        onError={handleAudioError}
        onEnded={handleEnded}
      />
  );

  // --- COLLAPSED VIEW (Mini Player) ---
  if (isCollapsed) {
      return (
        <div 
            className={`fixed bottom-6 right-6 z-50 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        >
            {audioEl}
            <div 
                onClick={() => setIsCollapsed(false)}
                className={`
                    w-12 h-12 rounded-full border border-white/20 bg-black/80 backdrop-blur-md
                    flex items-center justify-center cursor-pointer
                    hover:scale-110 hover:border-primary-orange transition-all duration-300
                    group shadow-[0_0_15px_rgba(0,0,0,0.5)]
                    ${playStatus === 'playing' ? 'animate-[spin_4s_linear_infinite]' : ''}
                `}
                title="Expand Music Player"
            >
                {playStatus === 'playing' ? (
                     <Disc size={20} className="text-primary-orange" />
                ) : (
                     <Play size={16} className="text-zinc-500 ml-0.5" fill="currentColor" />
                )}
                
                {/* Playing Indicator Dot */}
                {playStatus === 'playing' && (
                    <div className="absolute top-0 right-0 w-3 h-3 bg-primary-orange rounded-full animate-pulse border-2 border-black"></div>
                )}
            </div>
        </div>
      );
  }

  // --- EXPANDED VIEW (Full Player) ---
  return (
    <div 
      className={`fixed bottom-6 right-6 z-50 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
    >
      {audioEl}
      
      {/* Main Player UI */}
      <div 
        onClick={togglePlay}
        className={`
        relative flex items-center gap-4 p-3 pr-6
        bg-black/90 backdrop-blur-xl border cursor-pointer
        ${playStatus === 'error' ? 'border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 
          playStatus === 'playing' ? 'border-primary-orange shadow-[0_0_30px_rgba(255,69,0,0.3)]' : 
          playStatus === 'blocked' ? 'border-yellow-400 animate-pulse shadow-[0_0_30px_rgba(250,204,21,0.4)]' :
          'border-zinc-700 shadow-[0_0_30px_rgba(0,0,0,0.9)]'}
        hover:border-white transition-all duration-300 group rounded-sm select-none
      `}>
        
        {/* Minimize Button - Absolute Top Right */}
        <button 
            onClick={(e) => { e.stopPropagation(); setIsCollapsed(true); }}
            className="absolute -top-3 -right-3 w-6 h-6 bg-black border border-zinc-700 text-zinc-400 hover:text-white hover:border-primary-orange flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-20"
            title="Minimize"
        >
            <Minimize2 size={12} />
        </button>

        {/* Status Icon / Art */}
        <div 
            className={`relative w-14 h-14 flex items-center justify-center bg-zinc-900 border overflow-hidden shrink-0 
            ${playStatus === 'error' ? 'border-red-500' : 
              playStatus === 'playing' ? 'border-primary-orange' : 
              playStatus === 'blocked' ? 'border-yellow-400' :
              'border-zinc-500'} transition-colors`}
        >
           {playStatus === 'error' ? (
             <AlertTriangle size={20} className="text-red-500 animate-pulse" />
           ) : playStatus === 'blocked' ? (
             <Power size={20} className="text-yellow-400 animate-pulse" />
           ) : (
             <>
                {playStatus === 'playing' ? (
                    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-primary-orange/20 animate-pulse"></div>
                        <Disc size={32} className="text-white z-10 animate-[spin_3s_linear_infinite]" />
                        <div className="absolute inset-0 border-2 border-primary-orange/50 rounded-full scale-75 border-t-transparent animate-spin"></div>
                    </div>
                ) : (
                    <Play size={24} className="text-zinc-400 group-hover:text-white ml-1" fill="currentColor" />
                )}
                
                {playStatus === 'playing' && (
                  <div className="absolute bottom-0 left-0 w-full h-1/3 flex items-end justify-center gap-[2px] opacity-80 pointer-events-none">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i} 
                        className="w-[4px] bg-primary-orange animate-sound-wave"
                        style={{ 
                            animationDelay: `${i * 0.1}s`, 
                            animationDuration: '0.5s',
                        }} 
                      ></div>
                    ))}
                  </div>
                )}
             </>
           )}
        </div>

        {/* Track Info */}
        <div className="flex flex-col overflow-hidden min-w-[140px]">
           <div className="relative h-6 bg-black/50 rounded px-1 border-b border-zinc-800 flex items-center">
             <div className="w-full whitespace-nowrap overflow-hidden">
                <div className={`font-black-ops text-sm text-white ${playStatus === 'playing' ? 'animate-marquee' : ''} leading-5 tracking-wider`}>
                   {playStatus === 'error' ? "AUDIO OFFLINE" : 
                    playStatus === 'blocked' ? "SYSTEM HALTED" : 
                    TRACK.title}
                </div>
             </div>
           </div>
           <div className="flex items-center gap-2 pl-1 mt-1">
             <span className={`w-2 h-2 rounded-sm ${
                 playStatus === 'playing' ? 'bg-primary-orange animate-[pulse_0.1s_infinite]' : 
                 playStatus === 'error' ? 'bg-red-600' : 
                 playStatus === 'blocked' ? 'bg-yellow-400 animate-pulse' :
                 'bg-zinc-600'
             }`}></span>
             <span className={`font-noto font-bold text-[10px] ${playStatus === 'blocked' ? 'text-yellow-400' : 'text-zinc-400'}`}>
               {getStatusText()}
             </span>
           </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 border-l border-zinc-700 pl-4 ml-2" onClick={(e) => e.stopPropagation()}>
           <button 
             onClick={(e) => togglePlay(e)}
             className={`text-zinc-300 hover:text-primary-orange transition-colors p-1`}
           >
             {playStatus === 'playing' ? <Pause size={24} fill="currentColor" /> : 
              playStatus === 'blocked' || playStatus === 'error' ? <RefreshCw size={20} /> :
              <Play size={24} fill="currentColor" />}
           </button>

           <div className="group/vol relative flex items-center justify-center h-8 w-8">
             <button 
               onClick={toggleMute}
               className="text-zinc-300 hover:text-white transition-colors p-1 z-10"
             >
               {isMuted || volume === 0 ? <VolumeX size={20} /> : volume < 0.5 ? <Volume1 size={20} /> : <Volume2 size={20} />}
             </button>
             
             {/* Volume Slider Popup */}
             <div className="
               absolute bottom-full left-1/2 -translate-x-1/2 pb-6
               w-36 flex justify-center
               opacity-0 translate-y-2 pointer-events-none
               group-hover/vol:opacity-100 group-hover/vol:translate-y-0 group-hover/vol:pointer-events-auto
               transition-all duration-300 ease-out
               z-20
             ">
                <div className="w-full h-12 bg-black/95 border border-zinc-600 rounded shadow-[0_0_15px_rgba(0,0,0,0.8)] flex items-center justify-center px-4 relative">
                  <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2 h-2 bg-black border-r border-b border-zinc-600 rotate-45"></div>
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.05" 
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-full h-1 bg-zinc-600 rounded-lg appearance-none cursor-pointer accent-primary-orange hover:accent-white focus:outline-none focus:ring-1 focus:ring-primary-orange"
                  />
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
});

MusicPlayer.displayName = 'MusicPlayer';