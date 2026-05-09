import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { addSubmission } from '../../lib/contactSubmissions';

interface ContactProps {
  isDark: boolean;
}

export function Contact({ isDark }: ContactProps) {
  const { t } = useLanguage();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateUzbekPhone = (phone: string): boolean => {
    const cleanPhone = phone.replace(/\s+/g, '').replace(/[-()]/g, '');
    const uzbekPattern = /^\+998\d{9}$/;
    const uzbekPattern2 = /^998\d{9}$/;
    const localPattern = /^9\d{8}$/;
    const localPattern2 = /^33\d{8}$/;
    const localPattern3 = /^88\d{8}$/;
    const localPattern4 = /^77\d{8}$/;
    
    return uzbekPattern.test(cleanPhone) || 
           uzbekPattern2.test(cleanPhone) || 
           localPattern.test(cleanPhone) ||
           localPattern2.test(cleanPhone) ||
           localPattern3.test(cleanPhone) ||
           localPattern4.test(cleanPhone);
  };

  const formatPhoneDisplay = (phone: string): string => {
    const cleanPhone = phone.replace(/\s+/g, '').replace(/[-()]/g, '');
    
    if (cleanPhone.startsWith('+998')) {
      return cleanPhone;
    } else if (cleanPhone.startsWith('998')) {
      return '+' + cleanPhone;
    } else if (/^9\d{8}$/.test(cleanPhone) || /^33\d{8}$/.test(cleanPhone) || /^88\d{8}$/.test(cleanPhone) || /^77\d{8}$/.test(cleanPhone)) {
      return '+998' + cleanPhone;
    }
    
    return phone;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);

    // Validate all fields
    if (!firstName.trim()) {
      setSubmitError('Please enter your first name');
      return;
    }
    if (!lastName.trim()) {
      setSubmitError('Please enter your last name');
      return;
    }
    if (!email.trim()) {
      setSubmitError('Please enter your email');
      return;
    }
    if (!phone.trim()) {
      setSubmitError('Please enter your phone number');
      return;
    }
    if (!message.trim()) {
      setSubmitError('Please enter a message');
      return;
    }

    if (!validateUzbekPhone(phone)) {
      setSubmitError('Please enter a valid Uzbekistan phone number (format: +998XXXXXXXXX)');
      return;
    }

    try {
      addSubmission({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: formatPhoneDisplay(phone),
        message: message.trim(),
      });

      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setSubmitSuccess(true);
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      setSubmitError('An error occurred while submitting the form. Please try again.');
    }
  };

  return (
    <section id="contact" className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className={`text-4xl mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.contact.title}</h2>
          <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.contact.description}
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            {submitSuccess && (
              <div className={`mb-6 p-4 rounded-lg ${isDark ? 'bg-green-900 text-green-100' : 'bg-green-100 text-green-800'}`}>
                Your message has been sent successfully! We will contact you soon.
              </div>
            )}
            {submitError && (
              <div className={`mb-6 p-4 rounded-lg ${isDark ? 'bg-red-900 text-red-100' : 'bg-red-100 text-red-800'}`}>
                {submitError}
              </div>
            )}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t.contact.firstName}</label>
                  <input 
                    type="text" 
                    className={`w-full px-4 py-3 border ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'} rounded focus:outline-none ${isDark ? 'focus:border-white' : 'focus:border-black'}`}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={t.contact.john}
                    required
                  />
                </div>
                <div>
                  <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t.contact.lastName}</label>
                  <input 
                    type="text" 
                    className={`w-full px-4 py-3 border ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'} rounded focus:outline-none ${isDark ? 'focus:border-white' : 'focus:border-black'}`}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={t.contact.doe}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t.contact.email}</label>
                <input 
                  type="email" 
                  className={`w-full px-4 py-3 border ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'} rounded focus:outline-none ${isDark ? 'focus:border-white' : 'focus:border-black'}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.johnDoeExample}
                  required
                />
              </div>
              
              <div>
                <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t.contact.phone}</label>
                <input 
                  type="tel" 
                  className={`w-full px-4 py-3 border ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'} rounded focus:outline-none ${isDark ? 'focus:border-white' : 'focus:border-black'}`}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  pattern="[\+]?998[0-9]{2}[0-9]{3}[0-9]{2}[0-9]{2}"
                  title="Введите номер телефона Узбекистана (например: +998 90 123 45 67)"
                  required
                />
              </div>
              
              <div>
                <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t.contact.message}</label>
                <textarea 
                  rows={5}
                  className={`w-full px-4 py-3 border ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'} rounded focus:outline-none ${isDark ? 'focus:border-white' : 'focus:border-black'}`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.tellUsAboutProject}
                  required
                />
              </div>
              
              <button 
                type="submit"
                className={`w-full ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'} py-3 rounded transition`}
              >
                {t.contact.sendMessage}
              </button>
            </form>
          </div>
          
          <div className="space-y-6">
            <div className={`${isDark ? 'bg-gray-800' : 'bg-gray-50'} p-6 rounded-lg`}>
              <div className="flex gap-4">
                <div className={`w-12 h-12 ${isDark ? 'bg-gray-900' : 'bg-gray-200'} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <MapPin className={isDark ? 'text-white' : 'text-black'} size={24} />
                </div>
                <div>
                  <h3 className={`text-xl mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.contact.address}</h3>
                  <p
                    className={isDark ? 'text-gray-400' : 'text-gray-600'}
                    dangerouslySetInnerHTML={{ __html: t.contact.addressValue }}
                  />
                </div>
              </div>
            </div>
            
            <div className={`${isDark ? 'bg-gray-800' : 'bg-gray-50'} p-6 rounded-lg`}>
              <div className="flex gap-4">
                <div className={`w-12 h-12 ${isDark ? 'bg-gray-900' : 'bg-gray-200'} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Phone className={isDark ? 'text-white' : 'text-black'} size={24} />
                </div>
                <div>
                  <h3 className={`text-xl mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.contact.phone}</h3>
                  <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{t.contact.phoneValue}</p>
                </div>
              </div>
            </div>
            
            <div className={`${isDark ? 'bg-gray-800' : 'bg-gray-50'} p-6 rounded-lg`}>
              <div className="flex gap-4">
                <div className={`w-12 h-12 ${isDark ? 'bg-gray-900' : 'bg-gray-200'} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Mail className={isDark ? 'text-white' : 'text-black'} size={24} />
                </div>
                <div>
                  <h3 className={`text-xl mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.contact.email}</h3>
                  <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{t.contact.emailValue}</p>
                </div>
              </div>
            </div>
            
            <div className={`${isDark ? 'bg-gray-800' : 'bg-gray-50'} p-6 rounded-lg`}>
              <div className="flex gap-4">
                <div className={`w-12 h-12 ${isDark ? 'bg-gray-900' : 'bg-gray-200'} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Clock className={isDark ? 'text-white' : 'text-black'} size={24} />
                </div>
                <div>
                  <h3 className={`text-xl mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.contact.workingHours}</h3>
                  <p
                    className={isDark ? 'text-gray-400' : 'text-gray-600'}
                    dangerouslySetInnerHTML={{ __html: t.contact.workingHoursValue }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}