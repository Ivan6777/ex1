import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Github, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { RelatedGames } from './RelatedGames';
import { GameFrame } from './GameFrame';

// Mock game data
const gamesData: Record<string, any> = {
  'space-invaders': {
    title: 'Space Invaders Redux',
    description: 'Classic arcade shooter reimagined with modern React architecture. Use arrow keys to move and spacebar to shoot. Defend Earth from the alien invasion!',
    controls: [
      { key: '← →', action: 'Move left/right' },
      { key: 'SPACE', action: 'Fire weapon' },
      { key: 'P', action: 'Pause game' },
    ],
    tech: 'React + Canvas API',
    github: 'https://github.com/levgame/space-invaders',
  },
  'neon-racer': {
    title: 'Neon Racer',
    description: 'High-speed racing through cyberpunk cityscapes. Experience fluid 3D graphics powered by Three.js. Race against time in this futuristic racing challenge!',
    controls: [
      { key: 'W A S D', action: 'Accelerate/Steer' },
      { key: 'SHIFT', action: 'Nitro boost' },
      { key: 'R', action: 'Reset position' },
    ],
    tech: 'React + Three.js',
    github: 'https://github.com/levgame/neon-racer',
  },
  'pixel-dungeon': {
    title: 'Pixel Dungeon',
    description: 'Procedurally generated roguelike dungeon crawler. Every playthrough is unique. Battle monsters, collect loot, and descend deeper into the mysterious dungeon.',
    controls: [
      { key: 'W A S D', action: 'Move character' },
      { key: 'E', action: 'Use item' },
      { key: 'I', action: 'Inventory' },
    ],
    tech: 'React + Phaser',
    github: 'https://github.com/levgame/pixel-dungeon',
  },
  'cyber-chess': {
    title: 'Cyber Chess',
    description: 'Strategic chess with a futuristic visual overhaul. Classic rules, modern aesthetics. Challenge the AI or play with a friend in this reimagined chess experience.',
    controls: [
      { key: 'MOUSE', action: 'Select and move pieces' },
      { key: 'U', action: 'Undo move' },
      { key: 'N', action: 'New game' },
    ],
    tech: 'React + Chess.js',
    github: 'https://github.com/levgame/cyber-chess',
  },
  'rhythm-reactor': {
    title: 'Rhythm Reactor',
    description: 'Beat-matching rhythm game with reactive visuals. Feel the music as you hit notes in perfect sync. Visual effects pulse with every beat!',
    controls: [
      { key: 'A S D F', action: 'Hit notes' },
      { key: 'SPACE', action: 'Start/Pause' },
      { key: 'M', action: 'Toggle music' },
    ],
    tech: 'React + Web Audio API',
    github: 'https://github.com/levgame/rhythm-reactor',
  },
  'puzzle-nexus': {
    title: 'Puzzle Nexus',
    description: 'Mind-bending puzzle mechanics with smooth animations. Solve increasingly complex challenges that test your spatial reasoning and logic skills.',
    controls: [
      { key: 'MOUSE', action: 'Interact with puzzles' },
      { key: 'R', action: 'Reset level' },
      { key: 'H', action: 'Show hint' },
    ],
    tech: 'React + Redux',
    github: 'https://github.com/levgame/puzzle-nexus',
  },
};

export function GamePlayroom() {
  const { gameId } = useParams<{ gameId: string }>();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const game = gameId ? gamesData[gameId] : null;

  if (!game) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Game Not Found</h1>
          <Link to="/" className="text-[#0066FF] hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Background Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 102, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 102, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }} />
      </div>

      <div className="relative max-w-[1800px] mx-auto px-6">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-[#94A3B8] hover:text-[#0066FF] transition-colors duration-300 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Back to Library</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Game Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-6"
          >
            {/* Title Card */}
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border-2 border-[#0066FF]/30 rounded-2xl p-6">
              <h1 className="font-['Orbitron',sans-serif] text-3xl font-bold text-[#0066FF] mb-3">
                {game.title}
              </h1>
              <p className="text-[#94A3B8] leading-relaxed mb-4">
                {game.description}
              </p>
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-[#7DD3FC] font-mono">{game.tech}</span>
              </div>
            </div>

            {/* Controls Legend */}
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border-2 border-[#0066FF]/30 rounded-2xl p-6">
              <h2 className="font-['Orbitron',sans-serif] text-xl font-bold text-white mb-4 flex items-center">
                <span className="w-2 h-2 bg-[#0066FF] rounded-full mr-2 shadow-[0_0_8px_rgba(0,102,255,0.8)]" />
                CONTROLS
              </h2>
              <div className="space-y-3">
                {game.controls.map((control: any, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-mono text-sm bg-[#0066FF]/20 px-3 py-1 rounded border border-[#0066FF]/30 text-[#7DD3FC]">
                      {control.key}
                    </span>
                    <span className="text-[#94A3B8] text-sm">{control.action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border-2 border-[#0066FF]/30 rounded-2xl p-6">
              <h2 className="font-['Orbitron',sans-serif] text-xl font-bold text-white mb-4 flex items-center">
                <span className="w-2 h-2 bg-[#0066FF] rounded-full mr-2 shadow-[0_0_8px_rgba(0,102,255,0.8)]" />
                SETTINGS
              </h2>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="w-full flex items-center justify-between p-3 bg-[#0066FF]/10 rounded-lg border border-[#0066FF]/30 hover:bg-[#0066FF]/20 hover:border-[#0066FF] transition-all duration-300"
              >
                <span className="text-white">Sound Effects</span>
                {soundEnabled ? (
                  <Volume2 size={20} className="text-[#0066FF]" />
                ) : (
                  <VolumeX size={20} className="text-[#94A3B8]" />
                )}
              </button>
            </div>

            {/* GitHub Link */}
            <a
              href={game.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 bg-gradient-to-r from-[#0066FF] to-[#0052CC] text-white font-['Orbitron',sans-serif] font-bold text-center rounded-lg shadow-[0_0_20px_rgba(0,102,255,0.3),inset_0_-2px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Github size={20} />
              <span>View Code on GitHub</span>
            </a>
          </motion.div>

          {/* Center - Game Frame */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-9"
          >
            <GameFrame gameId={gameId!} gameTitle={game.title} />
          </motion.div>
        </div>

        {/* Related Games Section */}
        <RelatedGames currentGameId={gameId!} />
      </div>
    </div>
  );
}
