import { useParams } from 'react-router';
import { site } from '../config/site';
import { serviceCategories } from '../data/yamlLoader';
import CategoryPage from '../components/category/CategoryPage';
import ServicesSection from '../components/home/ServicesSection';
import SEO from '../components/SEO';

const Services: React.FC = () => {
  const { category } = useParams();

  if (!category) {
    const description = `Requirements, fees, processing times, and offices for the services of the ${site.lguName}, based on its Citizen's Charter.`;
    return (
      <>
        <SEO
          title="Services"
          description={description}
          keywords="Santo Niño services, requirements, fees, Citizen's Charter, local government"
        />
        <ServicesSection
          title="All local government services"
          description={description}
        />
      </>
    );
  }

  return (
    <CategoryPage
      key={category}
      slug={category}
      categories={serviceCategories.categories}
      basePath="/services"
      keywords="government services, requirements, fees"
    />
  );
};

export default Services;
