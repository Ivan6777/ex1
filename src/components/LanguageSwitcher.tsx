import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';

export function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex items-center bg-[#0066FF]/20 rounded-lg p-1 border border-[#0066FF]/30">
            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-md text-sm font-['Orbitron',sans-serif] transition-all duration-300 ${language === 'en'
                        ? 'bg-[#0066FF] text-white shadow-[0_0_10px_rgba(0,102,255,0.5)]'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
            >
                EN
            </button>
            <button
                onClick={() => setLanguage('ua')}
                className={`px-3 py-1 rounded-md text-sm font-['Orbitron',sans-serif] transition-all duration-300 ${language === 'ua'
                        ? 'bg-[#0066FF] text-white shadow-[0_0_10px_rgba(0,102,255,0.5)]'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
            >
                UA
            </button>
        </div>
    );
}
