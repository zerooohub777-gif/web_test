import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../../contexts/LanguageContext';
import videoSrc from './videos/video1.mp4';

interface HeroProps {
  isDark: boolean;
}

export function Hero({ isDark }: HeroProps) {
  const { t } = useLanguage();

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center mt-20">
      <div className="absolute inset-0 z-0">
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 ${isDark ? 'bg-black/70' : 'bg-black/50'}`}></div>
      </div>
      
      <div className="container mx-auto px-4 z-10 relative text-white">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl mb-6">
            {t.hero.title}
          </h1>
          <p className="text-xl mb-8">
            {t.hero.description}
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-white text-black px-8 py-3 rounded hover:bg-gray-200 transition"
            >
              {t.hero.startProject}
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="border-2 border-white text-white px-8 py-3 rounded hover:bg-white hover:text-gray-900 transition"
            >
              {t.hero.learnMore}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}