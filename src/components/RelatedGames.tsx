import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { getUnsplashImage } from '../lib/unsplash';

const relatedGames = [
  { id: 'space-invaders', title: 'Space Invaders Redux', thumbnail: 'space arcade game' },
  { id: 'neon-racer', title: 'Neon Racer', thumbnail: 'neon racing game' },
  { id: 'pixel-dungeon', title: 'Pixel Dungeon', thumbnail: 'pixel dungeon game' },
  { id: 'cyber-chess', title: 'Cyber Chess', thumbnail: 'futuristic chess game' },
  { id: 'rhythm-reactor', title: 'Rhythm Reactor', thumbnail: 'rhythm music game' },
  { id: 'puzzle-nexus', title: 'Puzzle Nexus', thumbnail: 'abstract puzzle game' },
];

interface RelatedGamesProps {
  currentGameId: string;
}

export function RelatedGames({ currentGameId }: RelatedGamesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const filteredGames = relatedGames.filter(game => game.id !== currentGameId);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="mt-16"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-['Orbitron',sans-serif] text-3xl font-bold text-white">
          OTHER GAMES <span className="text-[#0066FF]">YOU MIGHT LIKE</span>
        </h2>

        <div className="flex space-x-2">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 bg-[#0066FF]/20 border border-[#0066FF]/30 rounded-lg flex items-center justify-center hover:bg-[#0066FF]/30 hover:border-[#0066FF] transition-all duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} className="text-[#0066FF]" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 bg-[#0066FF]/20 border border-[#0066FF]/30 rounded-lg flex items-center justify-center hover:bg-[#0066FF]/30 hover:border-[#0066FF] transition-all duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} className="text-[#0066FF]" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {filteredGames.map((game, index) => (
          <Link
            key={game.id}
            to={`/game/${game.id}`}
            className="flex-shrink-0 group"
          >
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="w-64 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border-2 border-[#0066FF]/30 rounded-xl overflow-hidden hover:border-[#0066FF] hover:shadow-[0_0_30px_rgba(0,102,255,0.3)] transition-all duration-300"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={getUnsplashImage(game.thumbnail)}
                  alt={game.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
              </div>

              <div className="p-4">
                <h3 className="font-['Orbitron',sans-serif] text-lg font-bold text-white group-hover:text-[#0066FF] transition-colors duration-300">
                  {game.title}
                </h3>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </motion.section>
  );
}