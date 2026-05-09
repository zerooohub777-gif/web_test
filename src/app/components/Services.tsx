import { useEffect, useRef, useState } from 'react';
import { Home, Building2, Hammer, PaintBucket, Wrench, Lightbulb } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const services = [
  {
    icon: Home,
    titleKey: 'residential',
    descriptionKey: 'residentialDesc'
  },
  {
    icon: Building2,
    titleKey: 'commercial',
    descriptionKey: 'commercialDesc'
  },
  {
    icon: Hammer,
    titleKey: 'renovation',
    descriptionKey: 'renovationDesc'
  },
  {
    icon: PaintBucket,
    titleKey: 'interior',
    descriptionKey: 'interiorDesc'
  },
  {
    icon: Wrench,
    titleKey: 'maintenance',
    descriptionKey: 'maintenanceDesc'
  },
  {
    icon: Lightbulb,
    titleKey: 'consultation',
    descriptionKey: 'consultationDesc'
  }
];

interface ServicesProps {
  isDark: boolean;
}

// Smooth scroll function
export const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
};

export function Services({ isDark }: ServicesProps) {
  const { t } = useLanguage();
  const [lineAnimationComplete, setLineAnimationComplete] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Start line animation immediately when section is visible
            setTimeout(() => {
              setLineAnimationComplete(true);
              // Start card animation after line completes
              setTimeout(() => {
                setCardsVisible(true);
              }, 800);
            }, 200);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="services" ref={sectionRef} className={`py-20 ${isDark ? 'bg-black' : 'bg-gray-50'} relative overflow-hidden`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className={`text-4xl mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.services.title}</h2>
          <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.services.description}
          </p>
        </div>
        
        {/* Line Animation */}
        <div className="relative mb-16">
          <div 
            className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent transform -translate-y-1/2 top-1/2"
            style={{
              animation: lineAnimationComplete ? 'none' : 'slideLine 1.5s ease-out forwards',
              opacity: lineAnimationComplete ? 0 : 1,
              transition: 'opacity 0.3s ease-out'
            }}
          />
        </div>
        
        {/* Service Cards with Animation */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className={`${isDark ? 'bg-gray-900' : 'bg-white'} p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-700 transform ${
                  cardsVisible 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-10 opacity-0'
                }`}
                style={{
                  transitionDelay: cardsVisible ? `${index * 100}ms` : '0ms'
                }}
              >
                <div className={`w-16 h-16 ${isDark ? 'bg-gray-800 group-hover:bg-white' : 'bg-gray-100 group-hover:bg-black'} rounded-lg flex items-center justify-center mb-6 transition`}>
                  <Icon className={`${isDark ? 'text-white group-hover:text-black' : 'text-black group-hover:text-white'} transition`} size={32} />
                </div>
                <h3 className={`text-2xl mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.services[service.titleKey as keyof typeof t.services]}</h3>
                <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{t.services[service.descriptionKey as keyof typeof t.services]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}