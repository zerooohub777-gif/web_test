import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { Projects } from '../components/Projects';
import { About } from '../components/About';
import { Contact } from '../components/Contact';

interface HomePageProps {
  isDark: boolean;
}

export function HomePage({ isDark }: HomePageProps) {
  return (
    <>
      <Hero isDark={isDark} />
      <Services isDark={isDark} />
      <Projects isDark={isDark} />
      <About isDark={isDark} />
      <Contact isDark={isDark} />
    </>
  );
}
