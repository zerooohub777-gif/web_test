import { useEffect, useRef, useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import { useLanguage } from '../../contexts/LanguageContext';
import { X } from 'lucide-react';

interface ProjectsProps {
  isDark: boolean;
}

export function Projects({ isDark }: ProjectsProps) {
  const { t } = useLanguage();
  const [lineAnimationComplete, setLineAnimationComplete] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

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
    <section id="projects" ref={sectionRef} className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'} relative overflow-hidden`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className={`text-4xl mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.projects.title}</h2>
          <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.projects.description}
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

        {/* Project Cards with Animation */}
        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => {
            // Convert kebab-case to camelCase for translation key
            const toCamelCase = (str: string) => {
              return str.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
            };
            
            const projectDataKey = toCamelCase(project.id);
            const translatedProject = (t.projectsData as any)[projectDataKey];
            
            return (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer h-80 block"
              style={{
                transitionDelay: cardsVisible ? `${index * 150}ms` : '0ms',
                transform: cardsVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
                opacity: cardsVisible ? 1 : 0,
                transition: 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
            >
              <ImageWithFallback
                src={project.mainImage}
                alt={translatedProject?.title || project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-gray-300 text-sm">{translatedProject?.category || project.category}</span>
                  <h3 className="text-2xl">{translatedProject?.title || project.title}</h3>
                  <p className="text-sm text-gray-300 mt-1">{project.area} • {project.year}</p>
                </div>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
