/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gameData } from './gameData';
import { GameScene } from './types';
import { BookOpen, ArrowRight, RotateCcw } from 'lucide-react';

type GameState = 'TITLE' | 'INTRO' | 'CHAPTER' | 'GAME';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [currentSceneId, setCurrentSceneId] = useState(gameData.startSceneId);
  const [isBurning, setIsBurning] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isTitleClicked, setIsTitleClicked] = useState(false);
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    if (gameState === 'INTRO') {
      setShowContinue(false);
      // Total stagger time: 1 (delayChildren) + 3 (stagger 1) + 3 (stagger 2) + 3 (stagger 3) + 1 (buffer)
      const timer = setTimeout(() => setShowContinue(true), 11000);
      return () => clearTimeout(timer);
    }
  }, [gameState]);

  const currentScene: GameScene = useMemo(() => {
    return gameData.scenes[currentSceneId] || gameData.scenes[gameData.startSceneId];
  }, [currentSceneId]);

  const handleOptionClick = (nextSceneId: string) => {
    setCurrentSceneId(nextSceneId);
  };

  const startIntro = () => {
    setIsTitleClicked(true);
    setTimeout(() => {
      setGameState('INTRO');
      setIsTitleClicked(false); // Reset for next time if they return to title
    }, 800);
  };
  
  const handleIntroClick = () => {
    if (!showContinue) return;
    setIsBurning(true);
    // Slower transition to allow the burning animation to play out
    setTimeout(() => {
      setGameState('CHAPTER');
      setIsBurning(false);
    }, 4500); // Increased time for a very slow, detailed burn
  };

  if (gameState === 'TITLE') {
    return (
      <div className="min-h-screen bg-folk-black flex items-center justify-center p-4 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center z-10 w-full"
        >
          <h1 className="text-5xl md:text-8xl font-zh-heading text-folk-red mb-2 tracking-[0.1em] drop-shadow-[0_0_15px_rgba(139,0,0,0.3)] whitespace-nowrap">
            库帕拉之夜
          </h1>
          <p className="text-lg md:text-xl text-folk-gold font-folk tracking-[0.5em] mb-12 md:mb-16 opacity-70">
            КУПАЛЬСКАЯ НОЧЬ
          </p>
          <motion.button 
            onClick={startIntro}
            disabled={isTitleClicked}
            animate={{ 
              boxShadow: isTitleClicked ? "0 0 30px rgba(139, 0, 0, 0.4)" : [
                "0 0 0px rgba(166, 139, 76, 0)",
                "0 0 20px rgba(166, 139, 76, 0.2)",
                "0 0 0px rgba(166, 139, 76, 0)"
              ],
              borderColor: isTitleClicked ? "rgba(139, 0, 0, 0.5)" : [
                "rgba(166, 139, 76, 0.3)",
                "rgba(166, 139, 76, 0.6)",
                "rgba(166, 139, 76, 0.3)"
              ]
            }}
            transition={{ 
              duration: isTitleClicked ? 0.3 : 3,
              repeat: isTitleClicked ? 0 : Infinity,
              ease: "easeInOut"
            }}
            className={`group relative px-10 md:px-16 py-4 md:py-5 overflow-hidden border transition-all duration-500 ${
              isTitleClicked ? 'border-folk-red text-folk-red' : 'border-folk-gold/30 text-folk-gold hover:text-folk-gold'
            }`}
          >
            <span className="relative z-10 text-lg md:text-xl font-zh-heading tracking-[0.2em] uppercase transition-colors duration-300">
              开始旅程 / НАЧАТЬ ПУТЬ
            </span>
            {/* Decorative corners for button */}
            <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l transition-colors duration-500 ${isTitleClicked ? 'border-folk-red' : 'border-folk-gold/50'}`} />
            <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r transition-colors duration-500 ${isTitleClicked ? 'border-folk-red' : 'border-folk-gold/50'}`} />
            <div className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l transition-colors duration-500 ${isTitleClicked ? 'border-folk-red' : 'border-folk-gold/50'}`} />
            <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r transition-colors duration-500 ${isTitleClicked ? 'border-folk-red' : 'border-folk-gold/50'}`} />
          </motion.button>
        </motion.div>
        
        {/* Background elements for title */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-folk-red/10 blur-[180px] rounded-full" />
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black to-transparent" />
        </div>
      </div>
    );
  }

  if (gameState === 'INTRO') {
    return (
      <div 
        className="min-h-screen bg-black flex items-center justify-center p-8 cursor-pointer relative overflow-hidden"
        style={{ perspective: '1000px' }}
        onClick={!isBurning ? handleIntroClick : undefined}
      >
        {/* Advanced SVG Filters for Volumetric Fire & Smoke */}
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <defs>
            <filter id="burn-edge">
              <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="8" seed="10" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="60" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <filter id="volumetric-fire">
              <feTurbulence type="fractalNoise" baseFrequency="0.04 0.12" numOctaves="5" seed="5" result="noise">
                <animate attributeName="seed" from="1" to="100" dur="5s" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="50" />
              <feGaussianBlur stdDeviation="2" />
            </filter>
            <filter id="smoke-filter">
              <feTurbulence type="fractalNoise" baseFrequency="0.01 0.01" numOctaves="5" seed="1" result="noise">
                <animate attributeName="seed" from="1" to="50" dur="20s" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="100" />
            </filter>
            <filter id="char-filter">
              <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="1" />
              <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
            </filter>
          </defs>
        </svg>

        <AnimatePresence>
          {!isBurning && (
            <motion.div 
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 3,
                    delayChildren: 1,
                  }
                }
              }}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="max-w-3xl space-y-8 md:space-y-12 text-center"
            >
              <div className="space-y-6 md:space-y-8">
                <motion.p 
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 2.5, ease: "easeOut" } }
                  }}
                  className="text-folk-gold/60 text-xs md:text-sm tracking-[0.3em] uppercase font-zh-heading"
                >
                  Предыстория / 背景
                </motion.p>
                
                <div className="space-y-8 md:space-y-10">
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 2.5, ease: "easeOut" } }
                    }}
                    className="space-y-3"
                  >
                    <p className="text-folk-white text-lg md:text-2xl font-serif leading-relaxed italic">
                      "В самую короткую ночь в году, когда солнце достигает своего пика, границы между мирами истончаются..."
                    </p>
                    <p className="text-folk-gold/80 text-base md:text-xl font-serif tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                      “在一年中最短的夜晚，当太阳达到顶峰，世界之间的边界变得稀薄……”
                    </p>
                  </motion.div>

                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 2.5, ease: "easeOut" } }
                    }}
                    className="space-y-3"
                  >
                    <p className="text-folk-white text-lg md:text-2xl font-serif leading-relaxed italic">
                      "Духи леса and воды выходят na свет костров, а в самой чаще расцветает золотой папоротник."
                    </p>
                    <p className="text-folk-gold/80 text-base md:text-xl font-serif tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                      “森林与水中的神灵出现在篝火的光亮中，而在最深处的密林里，金色的蕨类花正在绽放。”
                    </p>
                  </motion.div>
                </div>
              </div>

              <AnimatePresence>
                {showContinue && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  >
                <motion.p 
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="text-folk-white/30 text-xs tracking-[0.5em] uppercase font-zh-heading"
                >
                  点击继续 / НАЖМИТЕ, ЧТОБЫ ПРОДОЛЖИТЬ
                </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Volumetric Burning Effect Overlay (Flames follow the edge) */}
        <AnimatePresence>
          {isBurning && (
            <div className="absolute inset-0 z-50 overflow-hidden pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
              {/* 1. The Paper being consumed */}
              <motion.div 
                initial={{ 
                  maskImage: 'linear-gradient(135deg, transparent 0%, black 15%, black 100%)',
                  WebkitMaskImage: 'linear-gradient(135deg, transparent 0%, black 15%, black 100%)'
                }}
                animate={{ 
                  maskImage: 'linear-gradient(135deg, transparent 85%, black 100%, black 100%)',
                  WebkitMaskImage: 'linear-gradient(135deg, transparent 85%, black 100%, black 100%)'
                }}
                transition={{ duration: 4, ease: "linear" }}
                className="absolute inset-0 bg-folk-white shadow-2xl"
                style={{ filter: 'url(#burn-edge)' }}
              />
              
              {/* 2. The Moving Fire Line (Optimized & Precise) */}
              <motion.div
                initial={{ 
                  maskImage: 'linear-gradient(135deg, transparent 0%, white 5%, transparent 15%)',
                  WebkitMaskImage: 'linear-gradient(135deg, transparent 0%, white 5%, transparent 15%)',
                  opacity: 0
                }}
                animate={{ 
                  maskImage: 'linear-gradient(135deg, transparent 85%, white 95%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(135deg, transparent 85%, white 95%, transparent 100%)',
                  opacity: [0, 1, 1, 0]
                }}
                transition={{ duration: 4, ease: "linear" }}
                className="absolute inset-0 z-20"
              >
                {/* Single high-performance fire line with turbulence */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, #fff 0%, #ffea00 2%, #ff4500 5%, transparent 10%)',
                    filter: 'url(#volumetric-fire)',
                    mixBlendMode: 'screen'
                  }}
                />
              </motion.div>

              {/* 3. The Charred Edge (Deep Texture) */}
              <motion.div
                initial={{ 
                  maskImage: 'linear-gradient(135deg, transparent 0%, white 5%, black 15%, black 100%)',
                  WebkitMaskImage: 'linear-gradient(135deg, transparent 0%, white 5%, black 15%, black 100%)',
                  opacity: 0
                }}
                animate={{ 
                  maskImage: 'linear-gradient(135deg, transparent 80%, white 85%, black 95%, black 100%)',
                  WebkitMaskImage: 'linear-gradient(135deg, transparent 80%, white 85%, black 95%, black 100%)',
                  opacity: [0, 1, 1, 0]
                }}
                transition={{ duration: 4.1, ease: "linear" }}
                className="absolute inset-0 z-10 bg-[#0a0500]"
                style={{ 
                  filter: 'url(#burn-edge)',
                  backgroundImage: 'radial-gradient(circle at 20% 20%, #331a00 0%, transparent 50%)'
                }}
              />

              {/* 4. Rising Smoke & Embers */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.4, 0], y: -100 }}
                transition={{ duration: 4.5, ease: "linear" }}
                className="absolute inset-0 z-30 bg-gray-900/30 mix-blend-multiply"
                style={{ filter: 'url(#smoke-filter)' }}
              />

              <div className="absolute inset-0 z-40">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={`ember-${i}`}
                    initial={{ 
                      x: (Math.random() * 100) + '%', 
                      y: (Math.random() * 100) + '%',
                      opacity: 0
                    }}
                    animate={{ 
                      y: '-20%',
                      opacity: [0, 1, 0],
                      scale: [0, 1.2, 0]
                    }}
                    transition={{ 
                      duration: 2 + Math.random() * 2,
                      delay: Math.random() * 2,
                      repeat: Infinity
                    }}
                    className="absolute w-1.5 h-1.5 bg-orange-500 rounded-full"
                    style={{ boxShadow: '0 0 10px #ff4500', filter: 'blur(0.5px)' }}
                  />
                ))}
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (gameState === 'CHAPTER') {
    return (
      <div className="min-h-screen bg-folk-black flex items-center justify-center overflow-hidden" style={{ perspective: '2000px' }}>
        <motion.div 
          initial={{ rotateY: 0, opacity: 1, transformOrigin: 'left' }}
          animate={isFlipping ? { 
            rotateY: -110, 
            opacity: 0,
            transition: { duration: 1.5, ease: [0.645, 0.045, 0.355, 1] }
          } : { rotateY: 0, opacity: 1 }}
          onAnimationComplete={() => {
            if (isFlipping) {
              setGameState('GAME');
              setIsFlipping(false);
            }
          }}
          onClick={() => !isFlipping && setIsFlipping(true)}
          className="text-center cursor-pointer group relative z-10 px-4 md:px-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
          >
            <h2 className="text-6xl md:text-8xl font-folk text-folk-red mb-4 md:mb-6 drop-shadow-[0_0_10px_rgba(139,0,0,0.2)] group-hover:drop-shadow-[0_0_20px_rgba(139,0,0,0.4)] transition-all">Глава I</h2>
            <div className="h-[1px] w-24 md:w-32 bg-folk-gold/40 mx-auto mb-4 md:mb-6 group-hover:w-48 transition-all duration-700" />
            <p className="text-xl md:text-2xl text-folk-gold/60 font-folk tracking-[0.4em] group-hover:text-folk-gold transition-colors">CHAPTER I</p>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: isFlipping ? 0 : [0, 0.4, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="mt-8 md:mt-12 text-folk-gold/30 text-[10px] md:text-xs tracking-[0.5em] uppercase font-zh-heading"
            >
              点击翻页 / НАЖМИТЕ, ЧТОБЫ ПЕРЕВЕРНУТЬ
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Background Paper Texture for the "next" page */}
        <div className="absolute inset-0 bg-folk-dark/20 pointer-events-none" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-folk-black text-folk-white font-body flex items-center justify-center p-0 relative overflow-hidden">
      {/* Folk Pattern Background Decoration */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/folk-pattern.png")' }} />
      
      {/* Subtle Heat Glow from corners */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-folk-red/5 blur-[100px] rounded-full" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-folk-gold/5 blur-[100px] rounded-full" />

      <div className="w-full min-h-[100dvh] md:h-screen bg-folk-dark/80 backdrop-blur-sm border-none md:border-none p-6 md:p-20 relative shadow-none flex flex-col items-center">
        {/* Inner Decorative Corner Brackets - Larger for PC */}
        <div className="absolute top-4 left-4 md:top-10 md:left-10 w-8 h-8 md:w-16 md:h-16 border-t border-l border-folk-gold/20" />
        <div className="absolute top-4 right-4 md:top-10 md:right-10 w-8 h-8 md:w-16 md:h-16 border-t border-r border-folk-gold/20" />
        <div className="absolute bottom-4 left-4 md:bottom-10 md:left-10 w-8 h-8 md:w-16 md:h-16 border-b border-l border-folk-gold/20" />
        <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 w-8 h-8 md:w-16 md:h-16 border-b border-r border-folk-gold/20" />

        <div className="max-w-4xl w-full h-full flex flex-col relative z-10">
          {/* Header */}
          <header className="mb-8 md:mb-20 text-center shrink-0">
            <div className="flex items-center justify-center gap-4 md:gap-8 mb-2 md:mb-4">
              <div className="h-[1px] w-12 md:w-24 bg-folk-gold/20" />
              <h1 className="text-2xl md:text-5xl font-zh-heading text-folk-red tracking-widest whitespace-nowrap">
                库帕拉之夜
              </h1>
              <div className="h-[1px] w-12 md:w-24 bg-folk-gold/20" />
            </div>
            <p className="text-[10px] md:text-sm uppercase tracking-[0.6em] text-folk-gold/30 font-folk">
              Купальская ночь
            </p>
          </header>

          <main className="flex-grow flex flex-col min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSceneId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col h-full"
              >
                {/* Scene Description */}
                <div className="mb-8 md:mb-20 flex-grow overflow-y-auto pr-4 custom-scrollbar">
                  <p className="text-xl md:text-4xl leading-[1.8] text-folk-white/90 font-serif tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                    “{currentScene.description}”
                  </p>
                </div>

                {/* Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mt-auto shrink-0 pb-8">
                  {currentScene.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleOptionClick(option.nextScene)}
                      className="group relative bg-folk-black/40 border border-folk-gold/10 p-5 md:p-8 text-left transition-all duration-500 hover:border-folk-red/50 hover:bg-folk-red/5"
                    >
                      <span className="relative z-10 flex items-center justify-between text-lg md:text-2xl text-folk-gold/80 group-hover:text-folk-white transition-colors font-serif tracking-wide">
                        {option.text}
                        <ArrowRight size={24} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0 text-folk-red" />
                      </span>
                      {/* Subtle hover line */}
                      <div className="absolute bottom-0 left-0 h-[1px] bg-folk-red w-0 group-hover:w-full transition-all duration-700" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Status Footer */}
          <footer className="mt-8 md:mt-20 pt-6 md:pt-10 border-t border-folk-gold/10 flex flex-wrap justify-between items-center font-folk text-[10px] md:text-xs uppercase tracking-[3px] text-folk-gold/30 gap-6">
            <div className="flex items-center gap-4 md:gap-12">
              <span className="text-folk-gold/50 font-zh-heading tracking-widest text-sm">夏至之夜</span>
              <div className="flex items-center gap-4 md:gap-8">
                <button 
                  onClick={() => setCurrentSceneId(gameData.startSceneId)}
                  className="hover:text-folk-red transition-colors flex items-center gap-2"
                >
                  <RotateCcw size={14} />
                  <span className="hidden sm:inline">重置本章</span>
                </button>
                <button 
                  onClick={() => {
                    setGameState('TITLE');
                    setCurrentSceneId(gameData.startSceneId);
                  }}
                  className="hover:text-folk-red transition-colors border-l border-folk-gold/10 pl-4 md:pl-8"
                >
                  返回标题
                </button>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <span className="opacity-50">1920s Folklore Adventure</span>
              <span className="opacity-30">© 2024</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
