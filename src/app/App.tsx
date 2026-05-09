import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetail } from './pages/ProjectDetail';
import { AdminPage } from './pages/AdminPage';
import { LanguageProvider } from '../contexts/LanguageContext';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <LanguageProvider>
      <Router>
        <div className={`min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
          <Header isDark={isDark} toggleTheme={toggleTheme} />
          <Routes>
            <Route path="/" element={<HomePage isDark={isDark} />} />
            <Route path="/project/:id" element={<ProjectDetail isDark={isDark} />} />
            <Route path="/line2026architettodebatto" element={<AdminPage isDark={isDark} />} />
          </Routes>
          <Footer isDark={isDark} />
        </div>
      </Router>
    </LanguageProvider>
  );
}