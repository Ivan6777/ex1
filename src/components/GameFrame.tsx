import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface GameFrameProps {
  gameId: string;
  gameTitle: string;
}

export function GameFrame({ gameId, gameTitle }: GameFrameProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading
    setIsLoading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 300);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [gameId]);

  return (
    <div className="relative">
      {/* Blue glowing frame */}
      <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border-4 border-[#0066FF] rounded-3xl p-2 shadow-[0_0_60px_rgba(0,102,255,0.4)]">
        {/* Corner accents */}
        <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-[#7DD3FC] rounded-tl-2xl" />
        <div className="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-[#7DD3FC] rounded-tr-2xl" />
        <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-[#7DD3FC] rounded-bl-2xl" />
        <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-[#7DD3FC] rounded-br-2xl" />

        {/* Game Container */}
        <div className="relative bg-black rounded-2xl overflow-hidden aspect-video">
          {isLoading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {/* Loading Animation */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 mb-6"
              >
                <div className="w-full h-full border-4 border-[#0066FF] border-t-transparent rounded-full" />
              </motion.div>

              <p className="text-[#0066FF] font-['Orbitron',sans-serif] text-xl mb-4">
                LOADING {gameTitle.toUpperCase()}
              </p>

              {/* Progress Bar */}
              <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#0066FF] to-[#7DD3FC] shadow-[0_0_10px_rgba(0,102,255,0.8)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <p className="text-[#94A3B8] text-sm mt-2 font-mono">{progress}%</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full flex items-center justify-center"
            >
              {/* Placeholder game content */}
              <div className="text-center p-12">
                <div className="mb-8">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#0066FF] to-[#7DD3FC] rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(0,102,255,0.6)]">
                    <span className="font-['Orbitron',sans-serif] text-5xl font-bold text-white">
                      {gameTitle.charAt(0)}
                    </span>
                  </div>
                </div>

                <h2 className="font-['Orbitron',sans-serif] text-3xl font-bold text-white mb-4">
                  {gameTitle}
                </h2>
                <p className="text-[#94A3B8] mb-6">
                  Game demo area - This is where the actual playable game would be rendered.
                </p>

                {/* Mock game controls indicator */}
                <div className="inline-block px-6 py-3 bg-[#0066FF]/20 border border-[#0066FF]/50 rounded-lg">
                  <p className="text-[#7DD3FC] font-mono text-sm">
                    Press SPACE to start
                  </p>
                </div>

                {/* Animated scanlines */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#0066FF] to-transparent"
                  animate={{
                    y: [0, 600],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Status indicator */}
      <div className="mt-4 flex items-center justify-between px-2">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-[#0066FF] rounded-full animate-pulse shadow-[0_0_8px_rgba(0,102,255,0.8)]" />
          <span className="text-[#94A3B8] text-sm font-mono">
            {isLoading ? 'INITIALIZING' : 'ACTIVE'}
          </span>
        </div>
        <span className="text-[#94A3B8] text-sm font-mono">FPS: 60</span>
      </div>
    </div>
  );
}
