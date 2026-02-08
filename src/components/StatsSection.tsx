import { motion } from 'motion/react';
import { Code2, Zap, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../lib/LanguageContext';

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span className="font-['Orbitron',sans-serif] text-5xl md:text-6xl font-bold text-[#0066FF]">
      {count}{suffix}
    </span>
  );
}

export function StatsSection() {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Trophy,
      value: 10,
      suffix: '+',
      label: t.stats.stat1.label,
      description: t.stats.stat1.desc,
    },
    {
      icon: Code2,
      value: 100,
      suffix: '%',
      label: t.stats.stat2.label,
      description: t.stats.stat2.desc,
    },
    {
      icon: Zap,
      value: 100,
      suffix: '%',
      label: t.stats.stat3.label,
      description: t.stats.stat3.desc,
    },
  ];

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative group"
              >
                {/* Card Background */}
                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-[#0066FF]/30 rounded-2xl p-8 hover:border-[#0066FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,102,255,0.3)]">
                  {/* Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className="w-16 h-16 bg-[#0066FF]/20 rounded-xl flex items-center justify-center group-hover:bg-[#0066FF]/30 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(0,102,255,0.4)]">
                      <Icon size={32} className="text-[#0066FF]" />
                    </div>
                  </div>

                  {/* Counter */}
                  <div className="text-center mb-3">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </div>

                  {/* Label */}
                  <h3 className="text-xl font-bold text-white text-center mb-2">
                    {stat.label}
                  </h3>

                  {/* Description */}
                  <p className="text-[#94A3B8] text-center text-sm">
                    {stat.description}
                  </p>

                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-[#0066FF] opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300" />
                </div>

                {/* Connecting line for desktop */}
                {index < stats.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-8 h-[2px] bg-gradient-to-r from-[#0066FF] to-transparent transform translate-x-full" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
