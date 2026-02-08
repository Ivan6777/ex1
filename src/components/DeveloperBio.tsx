import { motion } from 'motion/react';
import { Code2, Send } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

export function DeveloperBio() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative py-20 px-6 overflow-hidden">
      {/* Connecting lines from library */}
      <div className="absolute top-0 left-1/2 w-[2px] h-20 bg-gradient-to-b from-[#0066FF] to-transparent transform -translate-x-1/2" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border-2 border-[#0066FF]/30 rounded-3xl p-10 md:p-12"
        >
          {/* Neon connection lines */}
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-[#0066FF] rounded-full shadow-[0_0_10px_rgba(0,102,255,0.8)]" />
              <div className="w-20 h-[2px] bg-gradient-to-r from-[#0066FF] to-transparent" />
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-[#0066FF]/20 rounded-2xl mb-6 shadow-[0_0_30px_rgba(0,102,255,0.3)]"
            >
              <Code2 size={40} className="text-[#0066FF]" />
            </motion.div>

            <h2 className="font-['Orbitron',sans-serif] text-4xl md:text-5xl font-bold mb-4">
              {t.bio.title} <span className="text-[#0066FF]">{t.bio.titleHighlight}</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#0066FF] to-transparent mx-auto" />
          </div>

          {/* Bio Content */}
          <div className="space-y-6 text-center mb-8">
            <p className="text-[#94A3B8] text-lg leading-relaxed">
              {t.bio.p1}
              <span className="text-[#7DD3FC] font-semibold"> {t.bio.p1Highlight} </span>
              {t.bio.p1End}
            </p>

            <p className="text-[#94A3B8] text-lg leading-relaxed">
              {t.bio.p2}
              <span className="text-[#7DD3FC] font-semibold"> {t.bio.p2Highlight}</span>
              {t.bio.p2End}
            </p>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Gemini Canvas'].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-[#0066FF]/10 border border-[#0066FF]/30 rounded-lg text-[#7DD3FC] font-mono text-sm hover:bg-[#0066FF]/20 hover:border-[#0066FF] transition-all duration-300"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Contact */}
          <div className="flex justify-center mb-8">
            <motion.a
              href="https://t.me/Chupa_pupsss"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-[#0088cc]/20 border border-[#0088cc]/30 rounded-xl flex items-center space-x-3 hover:bg-[#0088cc]/30 hover:border-[#0088cc] hover:shadow-[0_0_20px_rgba(0,136,204,0.4)] transition-all duration-300 group"
            >
              <Send size={20} className="text-[#0088cc] group-hover:text-white transition-colors" />
              <span className="text-[#0088cc] font-['Orbitron',sans-serif] group-hover:text-white transition-colors">
                @Chupa_pupsss
              </span>
            </motion.a>
          </div>

          {/* Copyright */}
          <div className="flex justify-center mt-12">
            <p className="text-[#94A3B8] text-sm font-['Orbitron',sans-serif] tracking-wider">
              {t.bio.copyright}
            </p>
          </div>

          {/* Corner glow effects */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-[#0066FF] opacity-10 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#7DD3FC] opacity-10 blur-[80px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
