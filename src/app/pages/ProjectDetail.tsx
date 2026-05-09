import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft, MapPin, Calendar, Ruler, User, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface ProjectDetailProps {
  isDark: boolean;
}

export function ProjectDetail({ isDark }: ProjectDetailProps) {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const project = projectsData.find(p => p.id === id);
  
  // Convert kebab-case to camelCase for translation key
  const toCamelCase = (str: string) => {
    return str.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
  };
  
  const projectDataKey = id ? toCamelCase(id) : undefined;
  const translatedProject = projectDataKey ? (t.projectsData as any)[projectDataKey] : undefined;

  if (!project) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
        <div className="text-center">
          <h1 className="text-4xl mb-4">Project Not Found</h1>
          <Link to="/" className={`${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} underline`}>
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-black text-white' : 'bg-white text-gray-900'} pt-32`}>
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link 
          to="/#projects" 
          className={`inline-flex items-center gap-2 mb-8 ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} transition`}
        >
          <ArrowLeft size={20} />
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-12">
          <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm uppercase tracking-wide`}>
            {translatedProject?.category || project.category}
          </span>
          <h1 className="text-5xl mb-6">{translatedProject?.title || project.title}</h1>
          <p className={`text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'} max-w-3xl`}>
            {translatedProject?.description || project.description}
          </p>
        </div>

        {/* Project Info Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} p-6 rounded-lg`}>
            <div className="flex items-center gap-3 mb-2">
              <MapPin className={isDark ? 'text-white' : 'text-black'} size={24} />
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Location</span>
            </div>
            <p className={isDark ? 'text-white' : 'text-gray-900'}>{project.location}</p>
          </div>

          <div className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} p-6 rounded-lg`}>
            <div className="flex items-center gap-3 mb-2">
              <Calendar className={isDark ? 'text-white' : 'text-black'} size={24} />
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Year</span>
            </div>
            <p className={isDark ? 'text-white' : 'text-gray-900'}>{project.year}</p>
          </div>

          <div className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} p-6 rounded-lg`}>
            <div className="flex items-center gap-3 mb-2">
              <Ruler className={isDark ? 'text-white' : 'text-black'} size={24} />
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Area</span>
            </div>
            <p className={isDark ? 'text-white' : 'text-gray-900'}>{project.area}</p>
          </div>

          <div className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} p-6 rounded-lg`}>
            <div className="flex items-center gap-3 mb-2">
              <User className={isDark ? 'text-white' : 'text-black'} size={24} />
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Client</span>
            </div>
            <p className={isDark ? 'text-white' : 'text-gray-900'}>{project.client}</p>
          </div>
        </div>

        {/* Main Image */}
        <div className="mb-12">
          <ImageWithFallback
            src={project.mainImage}
            alt={project.title}
            className="w-full h-[600px] object-cover rounded-lg shadow-2xl"
          />
        </div>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl mb-6">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {(translatedProject?.features || project.features).map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className={isDark ? 'text-white' : 'text-black'} size={20} />
                <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl mb-6">Project Gallery</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {project.gallery.map((image, index) => (
                <div key={index} className="overflow-hidden rounded-lg shadow-lg">
                  <ImageWithFallback
                    src={image}
                    alt={`${project.title} - Image ${index + 1}`}
                    className="w-full h-64 object-cover hover:scale-110 transition duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} p-12 rounded-lg text-center`}>
          <h2 className="text-3xl mb-4">Interested in a Similar Project?</h2>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-6 max-w-2xl mx-auto`}>
            Contact us today to discuss your vision and learn how we can bring it to life.
          </p>
          <Link 
            to="/#contact" 
            className={`inline-block ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'} px-8 py-3 rounded transition`}
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
