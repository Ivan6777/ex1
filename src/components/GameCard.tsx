import { motion } from 'motion/react';
import { Code } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { getUnsplashImage } from '../lib/unsplash';

interface Game {
  id: string;
  title: string;
  thumbnail: string;
  tech: string;
  description: string;
  externalUrl?: string; // Optional external link
}

interface GameCardProps {
  game: Game;
  index: number;
}

export function GameCard({ game, index }: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      {game.externalUrl ? (
        <a href={game.externalUrl} target="_blank" rel="noopener noreferrer">
          <CardContent game={game} isHovered={isHovered} />
        </a>
      ) : (
        <Link to={`/game/${game.id}`}>
          <CardContent game={game} isHovered={isHovered} />
        </Link>
      )}
    </motion.div>
  );
}

function CardContent({ game, isHovered }: { game: Game; isHovered: boolean }) {
  return (
    <motion.div
      animate={{
        scale: isHovered ? 1.05 : 1,
      }}
      transition={{ duration: 0.3 }}
      className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-[#0066FF]/30 hover:border-[#0066FF] transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={getUnsplashImage(game.thumbnail)}
          alt={game.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-['Orbitron',sans-serif] text-2xl font-bold text-white mb-2 group-hover:text-[#0066FF] transition-colors duration-300">
          {game.title}
        </h3>

        <p className="text-[#94A3B8] text-sm mb-4 line-clamp-2">
          {game.description}
        </p>

        {/* Tech badge */}
        <div className="flex items-center space-x-2 mb-4">
          <Code size={16} className="text-[#7DD3FC]" />
          <span className="text-[#7DD3FC] text-sm font-mono">
            {game.tech}
          </span>
        </div>

        {/* Play Now Button */}
        <motion.div
          animate={{
            boxShadow: isHovered
              ? '0 0 30px rgba(0, 102, 255, 0.6)'
              : '0 0 0px rgba(0, 102, 255, 0)',
          }}
          transition={{ duration: 0.3 }}
          className="w-full py-3 bg-[#0066FF] text-white font-['Orbitron',sans-serif] font-bold text-center rounded-lg shadow-[inset_0_-2px_10px_rgba(0,0,0,0.3)] hover:bg-[#0052CC] transition-colors duration-300"
        >
          PLAY NOW
        </motion.div>
      </div>

      {/* Glow effect */}
      <motion.div
        animate={{
          opacity: isHovered ? 0.1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-[#0066FF] pointer-events-none"
      />

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#0066FF] to-transparent opacity-30 transform rotate-45 translate-x-10 -translate-y-10" />
      </div>
    </motion.div>
  );
}