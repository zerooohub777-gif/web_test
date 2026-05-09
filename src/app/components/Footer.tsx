import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import logo from '../../assets/985fdba7a44a594a7dd63b55ac46ccff03a6b7a5.png';

interface FooterProps {
  isDark: boolean;
}

export function Footer({ isDark }: FooterProps) {
  return (
    <footer className={`${isDark ? 'bg-black' : 'bg-gray-900'} text-white py-12`}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <img src={logo} alt="LINE Architecture & Design" className="h-12 invert" />
            </div>
            <p className="text-gray-400 mb-4">
              Professional construction services with a commitment to quality and excellence.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/1b6ARq3Urj/?mibextid=wwXIfr" className={`w-10 h-10 ${isDark ? 'bg-gray-900 hover:bg-white hover:text-black' : 'bg-gray-800 hover:bg-white hover:text-black'} rounded-full flex items-center justify-center transition`}>
                <Facebook size={20} />
              </a>
 
              <a href="https://www.instagram.com/lineuz_abduxamid/?igsh=MzNmNWZqY3FhMmdo&utm_source=qr#" className={`w-10 h-10 ${isDark ? 'bg-gray-900 hover:bg-white hover:text-black' : 'bg-gray-800 hover:bg-white hover:text-black'} rounded-full flex items-center justify-center transition`}>
                <Instagram size={20} />
              </a>

              <a href="https://web.telegram.org/k/#@Architetto85" className={`w-10 h-10 ${isDark ? 'bg-gray-900 hover:bg-white hover:text-black' : 'bg-gray-800 hover:bg-white hover:text-black'} rounded-full flex items-center justify-center transition`}>
                <Send size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition">Services</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-white transition">Projects</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition">About Us</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Residential Construction</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Commercial Projects</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Renovation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Interior Finishing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Maintenance</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe to get updates on our latest projects and offers.</p>
            <div className="flex gap-2">
  
            </div>
          </div>
        </div>
        
        <div className={`border-t ${isDark ? 'border-gray-900' : 'border-gray-800'} pt-8 text-center text-gray-400`}>
          <p>&copy; 2025 LINE Architecture & Design. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}