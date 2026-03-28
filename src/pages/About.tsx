import AboutHero from '../components/about/AboutHero';
import MissionVision from '../components/about/MissionVision';
import Values from '../components/about/Values';
import CTA from '../components/home/CTA';

export default function About() {
  return (
    <main>
      <AboutHero />
      <MissionVision />
      <Values />
      <CTA />
    </main>
  );
}
