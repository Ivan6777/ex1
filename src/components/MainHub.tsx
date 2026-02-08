import { motion } from 'motion/react';
import { GameCard } from './GameCard';
import { StatsSection } from './StatsSection';
import { HeroSection } from './HeroSection';
import { DeveloperBio } from './DeveloperBio';
import { useLanguage } from '../lib/LanguageContext';

export function MainHub() {
  const { t } = useLanguage();

  const games = [
    {
      id: 'snake-game',
      title: t.library.games.snake.title,
      thumbnail: 'retro snake game pixel art green',
      tech: 'Gemini Generative Game',
      description: t.library.games.snake.desc,
      externalUrl: 'https://gemini.google.com/share/1e9fa6ee5d0f',
    },
    {
      id: 'tanks-game',
      title: t.library.games.tanks.title,
      thumbnail: 'battle city tank game 8bit nintendo',
      tech: 'Gemini Generative Game',
      description: t.library.games.tanks.desc,
      externalUrl: 'https://gemini.google.com/share/c11d6f519006',
    },
    {
      id: 'snake-maze',
      title: t.library.games.maze.title,
      thumbnail: 'complex maze puzzle video game',
      tech: 'Gemini Generative Game',
      description: t.library.games.maze.desc,
      externalUrl: 'https://gemini.google.com/share/bfff86e1cf2d',
    },
    {
      id: 'racing-game',
      title: t.library.games.racing.title,
      thumbnail: 'formula 1 racing car speed blur',
      tech: 'Gemini Generative Game',
      description: t.library.games.racing.desc,
      externalUrl: 'https://gemini.google.com/share/d2eed653311c',
    },
    {
      id: 'racing-game-2',
      title: t.library.games.racing2.title,
      thumbnail: 'nascar racing car drift motion',
      tech: 'Gemini Generative Game',
      description: t.library.games.racing2.desc,
      externalUrl: 'https://gemini.google.com/share/d2eed653311c',
    },
    {
      id: 'ant-colony',
      title: t.library.games.ants.title,
      thumbnail: 'ant colony simulation insects nature',
      tech: 'Gemini Generative Game',
      description: t.library.games.ants.desc,
      externalUrl: 'https://gemini.google.com/share/6805c35c95bf',
    },
    {
      id: 'my-farm',
      title: t.library.games.farm.title,
      thumbnail: 'farm simulation agriculture crops animals',
      tech: 'Gemini Generative Game',
      description: t.library.games.farm.desc,
      externalUrl: 'https://gemini.google.com/share/fa03a5a92b99',
    },
    {
      id: 'bacteria-growth',
      title: t.library.games.bacteria.title,
      thumbnail: 'bacteria microorganism petri dish science',
      tech: 'Gemini Generative Game',
      description: t.library.games.bacteria.desc,
      externalUrl: 'https://gemini.google.com/share/34d16613533a',
    },
    {
      id: 'tower-defense',
      title: t.library.games.towerDefense.title,
      thumbnail: 'tower defense strategy game medieval',
      tech: 'Gemini Generative Game',
      description: t.library.games.towerDefense.desc,
      externalUrl: 'https://gemini.google.com/share/13836952526b',
    },
    {
      id: 'shooting-range',
      title: t.library.games.shooting.title,
      thumbnail: 'shooting range target practice fps',
      tech: 'Gemini Generative Game',
      description: t.library.games.shooting.desc,
      externalUrl: 'https://gemini.google.com/share/e6c69a65c656',
    },
    {
      id: 'forge-conveyor',
      title: t.library.games.forge.title,
      thumbnail: 'blacksmith forge anvil conveyor belt',
      tech: 'Gemini Generative Game',
      description: t.library.games.forge.desc,
      externalUrl: 'https://gemini.google.com/share/1b2c67a75e75',
    },
    {
      id: 'space-flagship',
      title: t.library.games.spaceFlagship.title,
      thumbnail: 'space flagship starship command bridge',
      tech: 'Gemini Generative Game',
      description: t.library.games.spaceFlagship.desc,
      externalUrl: 'https://gemini.google.com/share/5f31d0b4cad8',
    },
    {
      id: 'casino',
      title: t.library.games.casino.title,
      thumbnail: 'casino slot machine poker chips',
      tech: 'Gemini Generative Game',
      description: t.library.games.casino.desc,
      externalUrl: 'https://gemini.google.com/share/55d576177651',
    },
    {
      id: 'football',
      title: t.library.games.football.title,
      thumbnail: 'football soccer ball stadium',
      tech: 'Gemini Generative Game',
      description: t.library.games.football.desc,
      externalUrl: 'https://gemini.google.com/share/bbbcef3f58a0',
    },
    {
      id: 'art-generator',
      title: t.library.games.artGenerator.title,
      thumbnail: 'digital art abstract colorful painting',
      tech: 'Gemini Generative Game',
      description: t.library.games.artGenerator.desc,
      externalUrl: 'https://gemini.google.com/share/1f43967699d7',
    },
    {
      id: 'village-builder',
      title: t.library.games.villageBuilder.title,
      thumbnail: 'village medieval settlement buildings',
      tech: 'Gemini Generative Game',
      description: t.library.games.villageBuilder.desc,
      externalUrl: 'https://gemini.google.com/share/9b668581e00a',
    },
    {
      id: 'flag-war',
      title: t.library.games.flagWar.title,
      thumbnail: 'flag capture strategy battle',
      tech: 'Gemini Generative Game',
      description: t.library.games.flagWar.desc,
      externalUrl: 'https://gemini.google.com/share/5580765e3ac4',
    },
    {
      id: 'mushroom-battle',
      title: t.library.games.mushroomBattle.title,
      thumbnail: 'mushroom battle fantasy combat',
      tech: 'Gemini Generative Game',
      description: t.library.games.mushroomBattle.desc,
      externalUrl: 'https://gemini.google.com/share/e3f2a33f27e8',
    },
    {
      id: 'dense-forest',
      title: t.library.games.denseForest.title,
      thumbnail: 'dense forest grass nature exploration',
      tech: 'Gemini Generative Game',
      description: t.library.games.denseForest.desc,
      externalUrl: 'https://gemini.google.com/share/3f07aac34ff8',
    },
  ];

  return (
    <div className="pt-20">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 102, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 102, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Game Matrix */}
      <section id="library" className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-['Orbitron',sans-serif] text-4xl md:text-5xl font-bold mb-4 text-white">
              {t.library.title} <span className="text-[#0066FF]">{t.library.titleHighlight}</span>
            </h2>
            <p className="text-[#94A3B8] text-lg">{t.library.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game, index) => (
              <GameCard key={game.id} game={game} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Developer Bio */}
      <DeveloperBio />
    </div>
  );
}
