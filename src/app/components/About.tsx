import { CheckCircle, Award, Users, Clock } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface AboutProps {
  isDark: boolean;
}

export function About({ isDark }: AboutProps) {
  const { t } = useLanguage();

  const stats = [
    { icon: Award, value: '20+', label: t.about.yearsExperience },
    { icon: Users, value: '500+', label: t.about.happyClients },
    { icon: CheckCircle, value: '800+', label: t.about.projectsCompleted },
    { icon: Clock, value: '24/7', label: t.about.supportAvailable }
  ];

  const features = [
    t.about.licensed,
    t.about.quality,
    t.about.onTime,
    t.about.pricing,
    t.about.satisfaction,
    t.about.consultation
  ];
  return (
    <section id="about" className={`py-20 ${isDark ? 'bg-black' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className={`text-4xl mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.about.title}</h2>
            <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t.about.description1}
            </p>
            <p className={`mb-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t.about.description2}
            </p>
            
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className={isDark ? 'text-white' : 'text-black'} size={20} />
                  <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index}
                  className={`${isDark ? 'bg-gray-900' : 'bg-white'} p-8 rounded-lg shadow-md text-center`}
                >
                  <div className="flex justify-center mb-4">
                    <div className={`w-16 h-16 ${isDark ? 'bg-gray-800' : 'bg-gray-100'} rounded-full flex items-center justify-center`}>
                      <Icon className={isDark ? 'text-white' : 'text-black'} size={32} />
                    </div>
                  </div>
                  <div className={`text-3xl mb-2 ${isDark ? 'text-white' : 'text-black'}`}>{stat.value}</div>
                  <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}