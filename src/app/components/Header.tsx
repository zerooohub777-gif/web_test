import { Phone, Mail, Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../../contexts/LanguageContext';
import logo from '../../assets/logo.svg';

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export function Header({ isDark, toggleTheme }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleNavClick = (sectionId: string) => {
    navigate('/');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header className={`${isDark ? 'bg-gray-900' : 'bg-white'} shadow-sm fixed w-full top-0 z-50`}>

      
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            {!isDark && (
              <img
                src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSUW6_eH6XdTUszwk5QJjURtOQROawyeC8gA&s'
                alt="LINE Architecture & Design"
                width={50}
                height={50}
              />
            )}
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex gap-8 items-center">
            <li><button onClick={() => handleNavClick('home')} className={`${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.home}</button></li>
            <li><button onClick={() => handleNavClick('services')} className={`${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.services}</button></li>
            <li><button onClick={() => handleNavClick('projects')} className={`${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.projects}</button></li>
            <li><button onClick={() => handleNavClick('about')} className={`${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.about}</button></li>
            <li><button onClick={() => handleNavClick('contact')} className={`${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.contact}</button></li>
          </ul>
          
          <div className="hidden md:flex items-center gap-4">
            <LanguageSelector />
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <ul className="md:hidden mt-4 space-y-4">
            <li><button onClick={() => handleNavClick('home')} className={`block w-full text-left ${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.home}</button></li>
            <li><button onClick={() => handleNavClick('services')} className={`block w-full text-left ${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.services}</button></li>
            <li><button onClick={() => handleNavClick('projects')} className={`block w-full text-left ${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.projects}</button></li>
            <li><button onClick={() => handleNavClick('about')} className={`block w-full text-left ${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.about}</button></li>
            <li><button onClick={() => handleNavClick('contact')} className={`block w-full text-left ${isDark ? 'text-white hover:text-gray-400' : 'text-gray-700 hover:text-black'} transition`}>{t.nav.contact}</button></li>
            <li>
              <button 
                onClick={toggleTheme}
                className={`w-full p-2 rounded ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition flex items-center justify-center gap-2`}
              >
                {isDark ? <><Sun size={20} /> Light Mode</> : <><Moon size={20} /> Dark Mode</>}
              </button>
            </li>
            <li><button onClick={() => handleNavClick('contact')} className={`w-full ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'} px-6 py-2 rounded transition`}>{t.nav.contact}</button></li>
          </ul>
        )}
      </nav>
    </header>
  );
}
