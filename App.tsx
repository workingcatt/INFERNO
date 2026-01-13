import React, { useState, useEffect, useRef, useMemo } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import { Embers } from './components/Embers';
import { HeatHaze } from './components/HeatHaze';
import { MusicPlayer, MusicPlayerHandle } from './components/MusicPlayer';
import { WorldContent, CharacterContent, WebtoonContent, MapContent } from './components/ContentSections';
import { ModalType, MenuItem } from './types';
import { Wifi, ChevronRight, ChevronLeft, ArrowDown, Menu, X } from 'lucide-react';

/* --- NAVIGATION BAR COMPONENT --- */
const NavBar: React.FC<{ activeSection: string, scrollTo: (id: string) => void, visible: boolean }> = ({ activeSection, scrollTo, visible }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    // Only render navbar when entered
    if (!visible) return null;

    const navItems = [
        { id: 'home', label: '메인' },
        { id: 'world', label: '세계관' },
        { id: 'character', label: '세력' },
        { id: 'webtoon', label: '웹툰' },
        { id: 'map', label: '지도' },
    ];

    const handleNavClick = (id: string) => {
        scrollTo(id);
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10 transition-all duration-300 animate-[fadeIn_0.5s_ease-out]">
                <div className="max-w-[1600px] mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
                    {/* Logo Area */}
                    <div 
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => scrollTo('home')}
                    >
                        <div className="w-8 h-8 bg-primary-orange flex items-center justify-center font-black-ops text-black text-xl group-hover:rotate-180 transition-transform duration-500">
                            I
                        </div>
                        <div className="flex flex-col">
                            <span className="font-black-ops text-xl text-white tracking-widest leading-none group-hover:text-primary-orange transition-colors">INFERNO</span>
                            <span className="font-orbitron text-[9px] text-zinc-500 tracking-[0.3em] leading-none">IGNITE PROTOCOL</span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className={`
                                    relative font-noto text-sm font-bold tracking-widest px-2 py-1 transition-all duration-300
                                    ${activeSection === item.id 
                                        ? 'text-primary-orange text-shadow-[0_0_10px_#ff4500]' 
                                        : 'text-zinc-400 hover:text-white'}
                                `}
                            >
                                {item.label}
                                <span className={`
                                    absolute bottom-0 left-0 h-[2px] bg-primary-orange transition-all duration-300
                                    ${activeSection === item.id ? 'w-full' : 'w-0'}
                                `}></span>
                            </button>
                        ))}
                    </div>

                    {/* Right Status */}
                    <div className="hidden md:flex items-center gap-3 border-l border-white/10 pl-6">
                        <Wifi size={16} className="text-primary-orange animate-pulse" />
                        <span className="font-mono text-xs text-zinc-500">ONLINE</span>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button 
                        className="md:hidden text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`
                fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-24 px-8 transition-all duration-300 md:hidden
                ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
            `}>
                <div className="flex flex-col gap-6">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={`
                                text-left font-noto font-bold text-3xl tracking-wider py-4 border-b border-white/10
                                ${activeSection === item.id ? 'text-primary-orange border-primary-orange' : 'text-zinc-400'}
                            `}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
};

/* --- SECTION WRAPPER (Strict Snap + Scroll Isolation) --- */
const Section: React.FC<{ 
    id: string, 
    title: string, 
    subtitle?: string, 
    children: React.ReactNode,
    className?: string 
}> = ({ id, title, subtitle, children, className = "" }) => {
    return (
        <section 
            id={id} 
            className={`
                relative w-full flex flex-col items-center 
                snap-start shrink-0 overflow-hidden
                border-b border-white/5 ${className}
            `}
            style={{ 
                height: '100dvh', // Dynamic Viewport Height for better mobile support
                scrollSnapStop: 'always' // FORCE stop at this section
            }}
        >
             {/* Header Area (Fixed at top of section) */}
             <div className="w-full pt-20 md:pt-28 px-4 md:px-12 z-10 bg-gradient-to-b from-black via-black/90 to-transparent shrink-0">
                 <div className="max-w-[1400px] mx-auto w-full">
                    <div className="mb-4 md:mb-6 border-l-4 border-primary-orange pl-6 md:pl-10 relative">
                        <h2 className="font-black-ops text-3xl md:text-6xl text-white mb-2 uppercase tracking-tight">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="font-noto font-medium text-zinc-500 text-xs md:text-lg tracking-[0.3em] uppercase">
                                {subtitle}
                            </p>
                        )}
                        <div className="absolute top-0 left-0 -translate-y-1/2 translate-x-10 font-black-ops text-8xl md:text-9xl text-white/5 pointer-events-none select-none -z-10 whitespace-nowrap hidden lg:block">
                            {title}
                        </div>
                    </div>
                 </div>
             </div>

             {/* Content Area with Overscroll Contain (Locks scroll within this div) */}
             <div className="w-full flex-1 overflow-y-auto no-scrollbar px-4 md:px-12 pb-20 overscroll-contain">
                <div className="max-w-[1400px] mx-auto w-full">
                    {children}
                </div>
             </div>
        </section>
    );
};

/* --- INTRO SCREEN COMPONENT --- */
const IntroScreen: React.FC<{ 
    onIgnite: () => void; 
    isTransitioning: boolean;
}> = ({ onIgnite, isTransitioning }) => {
    const [titleVisible, setTitleVisible] = useState(false);
    const titleLetters = ['I', 'N', 'F', 'E', 'R', 'N', 'O'];

    useEffect(() => {
        const t = setTimeout(() => setTitleVisible(true), 500);
        return () => clearTimeout(t);
    }, []);

    return (
        <div className={`
            fixed top-0 left-0 w-full h-full flex flex-col justify-center items-center z-[100]
            bg-black transition-all duration-1000 ease-in-out
            ${isTransitioning ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'}
        `}>
            {/* Intro Backgrounds */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(50,50,50,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(50,50,50,0.3)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20 pointer-events-none"></div>
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/60 to-black pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-[100vw] overflow-hidden">
                <div className="font-noto font-bold text-primary-orange text-xs md:text-sm tracking-[0.3em] md:tracking-[0.5em] mb-4 transition-opacity duration-1000 delay-700 text-center">
                시스템 초기화 // 점화 준비
                </div>
                
                <h1 className="font-black-ops text-6xl sm:text-8xl md:text-9xl tracking-tighter relative flex flex-wrap justify-center mb-8 perspective-1000">
                    {titleLetters.map((letter, i) => (
                    <span 
                        key={i} 
                        className={`
                        inline-block origin-center
                        bg-clip-text text-transparent bg-gradient-to-b from-white via-primary-orange to-red-900
                        drop-shadow-[0_0_25px_rgba(255,69,0,0.6)]
                        ${titleVisible ? 'animate-cyber-slam' : 'opacity-0'}
                        `}
                        style={{ animationDelay: `${i * 60}ms` }}
                    >
                        {letter}
                    </span>
                    ))}
                </h1>

                <button 
                    onClick={onIgnite}
                    className={`
                        relative z-10 px-8 py-3 md:px-16 md:py-5 font-noto font-bold text-base md:text-xl text-white 
                        border border-white/20 bg-white/5 backdrop-blur-sm
                        tracking-[4px] uppercase transition-all duration-1000
                        hover:bg-primary-orange hover:text-black hover:border-primary-orange hover:shadow-[0_0_60px_#ff4500]
                        group overflow-hidden cursor-pointer
                        ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                    `}
                    style={{ transitionDelay: '1000ms' }}
                >
                    <span className="relative z-10">프로토콜 가동</span>
                    <div className="absolute top-0 left-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-[20deg] -translate-x-[200%] group-hover:animate-button-shine"></div>
                </button>
            </div>
            
            <div className="absolute bottom-8 font-mono text-zinc-600 text-xs">
                © 2145 NEO-BABEL SECURITY CORP.
            </div>
        </div>
    );
};

/* --- MAIN APP --- */
const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  
  const musicPlayerRef = useRef<MusicPlayerHandle>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Spy Logic
  useEffect(() => {
    if (!hasEntered) return;
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
        const scrollPosition = container.scrollTop;
        const windowHeight = window.innerHeight;
        // Use round to find nearest section
        const index = Math.round(scrollPosition / windowHeight);
        const sections = ['home', 'world', 'character', 'webtoon', 'map'];
        if (index >= 0 && index < sections.length) {
            setActiveSection(sections[index]);
        }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [hasEntered]);

  // Hero Slider
  useEffect(() => {
      if (!hasEntered) return;
      const interval = setInterval(() => {
          handleNextHero();
      }, 8000);
      return () => clearInterval(interval);
  }, [hasEntered, activeHeroIndex]);

  // Generate a random map image index whenever the hero index changes (effectively changing the map image every cycle)
  const randomMapImg = useMemo(() => {
    const idx = Math.floor(Math.random() * 30) + 1;
    return `https://itimg.kr/809/INFERNO/LM/${idx}.png`;
  }, [activeHeroIndex]);

  const menuItems: MenuItem[] = [
    { 
      id: ModalType.WORLD, 
      title: 'WORLD ARCHIVE', 
      subtitle: '재앙의 기록과 인류의 역사',
      imgUrl: 'https://itimg.kr/809/site/INFERNO/world.png?_t=1767428560'
    },
    { 
      id: ModalType.CHARACTER, 
      title: 'FACTION ROSTER', 
      subtitle: '주요 세력 및 인물 데이터', 
      imgUrl: 'https://itimg.kr/809/site/INFERNO/character.png?_t=1767427253'
    },
    { 
      id: ModalType.WEBTOON, 
      title: 'ORIGINAL SERIES', 
      subtitle: '공식 웹툰 에피소드',
      imgUrl: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=2808&auto=format&fit=crop'
    },
    { 
      id: ModalType.MAP, 
      title: 'TACTICAL MAP', 
      subtitle: '실시간 작전 구역 현황',
      imgUrl: randomMapImg
    },
  ];

  const handleNextHero = () => {
    setActiveHeroIndex((prev) => (prev + 1) % menuItems.length);
  };
  
  const handlePrevHero = () => {
    setActiveHeroIndex((prev) => (prev - 1 + menuItems.length) % menuItems.length);
  };

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>, fallback: string) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  };

  const handleIgnite = () => {
    setIsTransitioning(true);
    
    // Play music immediately on user interaction
    if (musicPlayerRef.current) {
        musicPlayerRef.current.play().catch(e => console.error("Play failed", e));
    }

    setTimeout(() => {
        setHasEntered(true);
        setIsTransitioning(false);
    }, 1000);
  };

  const scrollToSection = (id: string) => {
      if (containerRef.current) {
          const element = document.getElementById(id);
          if (element) {
              containerRef.current.scrollTo({
                  top: element.offsetTop,
                  behavior: 'smooth'
              });
          }
      }
  };

  const activeHeroItem = menuItems[activeHeroIndex];

  return (
    <Router>
      {/* Persistent Components */}
      <MusicPlayer ref={musicPlayerRef} visible={hasEntered} />
      <div className="fixed inset-0 z-[1] pointer-events-none">
          <HeatHaze />
          <Embers />
      </div>

      {/* Intro Overlay */}
      {!hasEntered && (
          <IntroScreen onIgnite={handleIgnite} isTransitioning={isTransitioning} />
      )}

      {/* Main Scroll Container */}
      <div 
        ref={containerRef}
        className={`
            relative w-full h-[100dvh] font-sans bg-black selection:bg-primary-orange selection:text-black 
            snap-y snap-mandatory overflow-y-auto no-scrollbar overscroll-none
            transition-opacity duration-1000
            ${hasEntered ? 'opacity-100 pointer-events-auto' : 'opacity-0 overflow-hidden pointer-events-none'}
        `}
      >
        <NavBar activeSection={activeSection} scrollTo={scrollToSection} visible={hasEntered} />

        {/* --- SECTION 1: HOME (HERO) --- */}
        <section 
            id="home" 
            className="relative w-full snap-start shrink-0 overflow-hidden"
            style={{ height: '100dvh', scrollSnapStop: 'always' }}
        >
            {/* Background Image Slider */}
            {menuItems.map((item, index) => (
                <div 
                    key={item.id}
                    className={`
                        absolute inset-0 transition-all duration-1000 ease-in-out
                        ${index === activeHeroIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-110 z-0'}
                    `}
                >
                    <img 
                        src={item.imgUrl} 
                        alt={item.title}
                        onError={(e) => handleImgError(e, 'https://images.unsplash.com/photo-1626260113600-e78d2b217315?q=80&w=1000&auto=format&fit=crop')}
                        className="w-full h-full object-cover filter brightness-[0.4] contrast-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80"></div>
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                </div>
            ))}

            {/* Hero Content */}
            <div className="absolute inset-0 z-20 flex flex-col justify-end pb-24 md:pb-32 px-12 md:px-32 pointer-events-none">
                <div className="max-w-4xl relative pointer-events-auto">
                    <div className="w-20 h-1 bg-primary-orange mb-6 shadow-[0_0_15px_#ff4500]"></div>
                    <div key={activeHeroIndex} className="animate-[slideInRight_0.6s_cubic-bezier(0.16,1,0.3,1)]">
                        <div className="flex items-center gap-4 mb-2">
                            <span className="font-orbitron text-primary-orange text-sm md:text-base tracking-[0.3em]">
                                0{activeHeroIndex + 1} // 0{menuItems.length}
                            </span>
                            <span className="h-[1px] w-12 bg-zinc-600"></span>
                            <span className="font-noto text-zinc-400 text-sm tracking-widest uppercase">
                                {activeHeroItem.id === ModalType.WORLD ? '세계관' : 
                                 activeHeroItem.id === ModalType.CHARACTER ? '세력' : 
                                 activeHeroItem.id === ModalType.WEBTOON ? '웹툰' : '지도'}
                            </span>
                        </div>

                        <h2 className="font-black-ops text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-4 tracking-tighter drop-shadow-2xl leading-[0.9]">
                            {activeHeroItem.title.split(' ').map((word, i) => (
                                <span key={i} className="block">{word}</span>
                            ))}
                        </h2>

                        <p className="font-noto text-zinc-300 text-sm md:text-xl tracking-wide max-w-xl border-l-2 border-zinc-700 pl-4 mb-10 bg-black/40 py-2 pr-4 backdrop-blur-sm">
                            {activeHeroItem.subtitle}
                        </p>

                        <button 
                            onClick={() => scrollToSection(activeHeroItem.id === 'MAP' ? 'map' : activeHeroItem.id.toLowerCase())}
                            className="group relative px-8 md:px-10 py-3 md:py-4 bg-transparent border border-white/30 text-white font-noto font-bold text-lg md:text-xl tracking-[0.2em] overflow-hidden hover:border-primary-orange transition-colors duration-300"
                        >
                            <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors duration-300">
                                작전 구역 진입 <ArrowDown size={18} fill="currentColor" />
                            </span>
                            <div className="absolute inset-0 bg-primary-orange transform -translate-x-full skew-x-12 group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Hero Arrows */}
            <button onClick={handleNextHero} className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-30 p-2 md:p-4 text-white/20 hover:text-primary-orange hover:scale-110 transition-all">
                <ChevronRight className="w-10 h-10 md:w-16 md:h-16 drop-shadow-[0_0_10px_rgba(0,0,0,1)]" strokeWidth={1} />
            </button>
            <button onClick={handlePrevHero} className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-30 p-2 md:p-4 text-white/20 hover:text-primary-orange hover:scale-110 transition-all">
                <ChevronLeft className="w-10 h-10 md:w-16 md:h-16 drop-shadow-[0_0_10px_rgba(0,0,0,1)]" strokeWidth={1} />
            </button>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 animate-bounce flex flex-col items-center opacity-70">
                <span className="text-[10px] font-orbitron tracking-widest mb-1 text-zinc-400">SCROLL</span>
                <ArrowDown size={20} className="text-primary-orange" />
            </div>
        </section>

        {/* --- SECTION 2: WORLD --- */}
        <Section id="world" title="World Archive" subtitle="재앙의 기록" className="bg-[#0a0a0a]">
            <WorldContent />
        </Section>

        {/* --- SECTION 3: CHARACTER --- */}
        <Section id="character" title="Faction Roster" subtitle="세력별 요원 데이터" className="bg-black">
            <CharacterContent />
        </Section>

        {/* --- SECTION 4: WEBTOON --- */}
        <Section id="webtoon" title="Original Series" subtitle="공식 에피소드" className="bg-[#080808]">
            <WebtoonContent />
        </Section>

        {/* --- SECTION 5: MAP --- */}
        <Section id="map" title="Tactical Map" subtitle="실시간 구역 현황" className="bg-zinc-950">
            <MapContent />
        </Section>

      </div>
    </Router>
  );
};

export default App;