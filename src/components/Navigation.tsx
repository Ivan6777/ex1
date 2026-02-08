import { Link, useLocation } from 'react-router-dom';
import { Home, Library, User } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navigation() {
  const location = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { name: t.nav.home, path: '/', icon: Home },
    { name: t.nav.library, path: '/#library', icon: Library },
    { name: t.nav.about, path: '/#about', icon: User },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#0066FF]/30">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-[#0066FF] rounded-lg flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(0,102,255,0.6)] transition-all duration-300">
              <span className="text-black font-bold text-lg">L</span>
            </div>
            <span className="font-['Orbitron',sans-serif] text-xl font-bold text-[#0066FF]">LEV GAME</span>
          </Link>

          {/* Nav Items */}
          <div className="flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path.includes('#') && location.pathname === '/');

              return (
                <a
                  key={item.name}
                  href={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${isActive
                    ? 'bg-[#0066FF]/20 text-[#0066FF] shadow-[0_0_15px_rgba(0,102,255,0.3)]'
                    : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                    }`}
                >
                  <Icon size={18} />
                  <span className="hidden md:inline">{item.name}</span>
                </a>
              );
            })}

            <div className="pl-4 border-l border-[#0066FF]/30">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
