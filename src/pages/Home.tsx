import Hero from '../components/sections/Hero';
import ServicesSection from '../components/home/ServicesSection';
import GovernmentActivitySection from '../components/home/GovernmentActivitySection';
import SEO from '../components/SEO';
import { site } from '../config/site';

const Home: React.FC = () => {
  return (
    <>
      <SEO
        description={`${site.tagline} Not an official government website.`}
        keywords="Santo Niño, Cagayan, LGU, municipal government, services, transparency"
      />
      <Hero />
      <ServicesSection />
      <GovernmentActivitySection />
    </>
  );
};

export default Home;
