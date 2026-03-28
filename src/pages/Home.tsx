import Hero from '../components/home/Hero';
import AboutPreview from '../components/home/AboutPreview';
import ServicesSummary from '../components/home/ServicesSummary';
import WhyChooseUs from '../components/home/WhyChooseUs';
import CTA from '../components/home/CTA';
import ContactForm from '../components/shared/ContactForm';

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <ServicesSummary />
      <WhyChooseUs />
      <CTA />
      <ContactForm />
    </main>
  );
}
