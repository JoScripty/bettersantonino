import { useParams } from 'react-router';
import { site } from '../config/site';
import { governmentCategories } from '../data/yamlLoader';
import CategoryPage from '../components/category/CategoryPage';
import GovernmentActivitySection from '../components/home/GovernmentActivitySection';
import SEO from '../components/SEO';

const Government: React.FC = () => {
  const { category } = useParams();

  if (!category) {
    const description = `Officials, offices, barangays, plans, and ways to take part in the ${site.lguName}.`;
    return (
      <>
        <SEO
          title="Government"
          description={description}
          keywords="Santo Niño officials, mayor, Sangguniang Bayan, municipal offices, barangays"
        />
        <GovernmentActivitySection
          title="Your Government"
          description={description}
        />
      </>
    );
  }

  return (
    <CategoryPage
      key={category}
      slug={category}
      categories={governmentCategories.categories}
      basePath="/government"
      keywords="local government, officials, municipal offices"
    />
  );
};

export default Government;
