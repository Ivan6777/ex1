import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { MainHub } from './components/MainHub';
import { GamePlayroom } from './components/GamePlayroom';
import { LanguageProvider } from './lib/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-black text-white">
          <Navigation />
          <Routes>
            <Route path="/" element={<MainHub />} />
            <Route path="/game/:gameId" element={<GamePlayroom />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}
