import { motion } from 'motion/react';
import { Gamepad2 } from 'lucide-react';
import { NeuralBackground } from './NeuralBackground';
import { useLanguage } from '../lib/LanguageContext';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <NeuralBackground />
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        {/* 3D Floating Game Controller */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotateZ: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-[#0066FF] to-[#7DD3FC] rounded-3xl flex items-center justify-center shadow-[0_0_60px_rgba(0,102,255,0.6)]">
              <Gamepad2 size={64} className="text-white" />
            </div>
            {/* Blue aura effect */}
            <div className="absolute inset-0 bg-[#0066FF] rounded-3xl blur-xl opacity-50 animate-pulse" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-['Orbitron',sans-serif] text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
        >
          <span className="bg-gradient-to-r from-[#0066FF] via-[#7DD3FC] to-[#0066FF] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(0,102,255,0.8)]">
            {t.hero.title}
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-2xl text-[#94A3B8] mb-12 max-w-3xl mx-auto"
        >
          {t.hero.subtitle}{' '}
          <span className="text-[#7DD3FC] font-semibold">{t.hero.tech1}</span> &{' '}
          <span className="text-[#7DD3FC] font-semibold">{t.hero.tech2}</span>
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href="#library"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-10 py-4 bg-[#0066FF] text-white font-['Orbitron',sans-serif] font-bold text-lg rounded-lg shadow-[0_0_30px_rgba(0,102,255,0.5),inset_0_-2px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_0_50px_rgba(0,102,255,0.8),inset_0_-2px_10px_rgba(0,0,0,0.3)] transition-all duration-300"
        >
          {t.hero.cta}
        </motion.a>

        {/* Scanline Effect */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#0066FF] to-transparent"
          animate={{
            y: [0, 800],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
    </section>
  );
}
