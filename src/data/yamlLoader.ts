import * as yaml from 'js-yaml';

// Type definitions for the services data
export interface Subcategory {
  name: string;
  slug: string;
  description?: string;
}

export interface Category {
  category: string;
  slug: string;
  description: string;
  icon: string;
  subcategories?: Subcategory[]; // Keep for backward compatibility
}

export interface CategoryData {
  categories: Category[];
  description: string;
}

/** The municipal office responsible for a category (from the official site). */
export interface OfficeInfo {
  name: string;
  head?: string;
  headTitle?: string;
  facebook?: string;
  phone?: string;
  /** Link to the office's Citizen's Charter PDF. */
  charter?: string;
}

export interface FormLink {
  name: string;
  url: string;
}

export interface CategoryIndexData {
  title?: string;
  description?: string;
  layout?: 'grid' | 'list';
  /** Show a filter box above the page cards (e.g. for long lists). */
  searchable?: boolean;
  office?: OfficeInfo;
  forms?: FormLink[];
  pages: Subcategory[];
}

// Import the YAML file as raw text
import servicesYamlContent from './services.yaml?raw';
import governmentActivitiesYamlContent from './government.yaml?raw';

// Import all category index files statically
import healthServicesIndex from '../../content/services/health-services/index.yaml?raw';
import educationIndex from '../../content/services/education/index.yaml?raw';
import businessIndex from '../../content/services/business/index.yaml?raw';
import socialWelfareIndex from '../../content/services/social-welfare/index.yaml?raw';
import agricultureFisheriesIndex from '../../content/services/agriculture-fisheries/index.yaml?raw';
import infrastructurePublicWorksIndex from '../../content/services/infrastructure-public-works/index.yaml?raw';
import garbageWasteDisposalIndex from '../../content/services/garbage-waste-disposal/index.yaml?raw';
import environmentIndex from '../../content/services/environment/index.yaml?raw';
import disasterPreparednessIndex from '../../content/services/disaster-preparedness/index.yaml?raw';
import housingLandUseIndex from '../../content/services/housing-land-use/index.yaml?raw';
import civilRegistryIndex from '../../content/services/civil-registry/index.yaml?raw';
import governmentDepartmentsIndex from '../../content/government/departments/index.yaml?raw';
import aboutSantoNinoIndex from '../../content/government/about-santo-nino/index.yaml?raw';
import barangaysIndex from '../../content/government/barangays/index.yaml?raw';
import plansAndProgramsIndex from '../../content/government/plans-and-programs/index.yaml?raw';
import publicParticipationIndex from '../../content/government/public-participation/index.yaml?raw';

// Create a mapping of category slugs to their YAML content
const categoryIndexMap: { [key: string]: string } = {
  'health-services': healthServicesIndex,
  education: educationIndex,
  business: businessIndex,
  'social-welfare': socialWelfareIndex,
  'agriculture-fisheries': agricultureFisheriesIndex,
  'infrastructure-public-works': infrastructurePublicWorksIndex,
  'garbage-waste-disposal': garbageWasteDisposalIndex,
  environment: environmentIndex,
  'disaster-preparedness': disasterPreparednessIndex,
  'housing-land-use': housingLandUseIndex,
  'civil-registry': civilRegistryIndex,
  departments: governmentDepartmentsIndex,
  'about-santo-nino': aboutSantoNinoIndex,
  barangays: barangaysIndex,
  'plans-and-programs': plansAndProgramsIndex,
  'public-participation': publicParticipationIndex,
};

// Parse the YAML content
export const serviceCategories: CategoryData = yaml.load(
  servicesYamlContent
) as CategoryData;

export const governmentCategories: CategoryData = yaml.load(
  governmentActivitiesYamlContent
) as CategoryData;

export interface CategoryIndex {
  title?: string;
  description?: string;
  layout: 'grid' | 'list';
  searchable?: boolean;
  office?: OfficeInfo;
  forms?: FormLink[];
  pages: Subcategory[];
}

// Function to load category index data
export async function loadCategoryIndex(
  categorySlug: string
): Promise<CategoryIndex> {
  const yamlContent = categoryIndexMap[categorySlug];
  if (!yamlContent) {
    return { layout: 'list', pages: [] };
  }
  try {
    const indexData: CategoryIndexData = yaml.load(
      yamlContent
    ) as CategoryIndexData;
    return {
      title: indexData.title,
      description: indexData.description,
      layout: indexData.layout ?? 'list',
      searchable: Boolean(indexData.searchable),
      office: indexData.office,
      forms: indexData.forms ?? [],
      pages: indexData.pages || [],
    };
  } catch (parseError) {
    console.warn(
      `Failed to parse YAML content for category ${categorySlug}:`,
      parseError
    );
    return { layout: 'list', pages: [] };
  }
}

// Function to get subcategories for a category (with caching)
const categoryCache = new Map<string, CategoryIndex>();

export async function getCategorySubcategories(
  categorySlug: string
): Promise<CategoryIndex> {
  if (categoryCache.has(categorySlug)) {
    return categoryCache.get(categorySlug)!;
  }

  const result = await loadCategoryIndex(categorySlug);
  categoryCache.set(categorySlug, result);
  return result;
}

export interface PageEntry {
  title: string;
  description?: string;
  href: string;
  section: string;
}

/** Every service and government page, read synchronously (used by search). */
export function getAllPageEntries(): PageEntry[] {
  const entries: PageEntry[] = [];
  const add = (data: CategoryData, base: 'services' | 'government') => {
    for (const cat of data.categories) {
      entries.push({
        title: cat.category,
        description: cat.description,
        href: `/${base}/${cat.slug}`,
        section: base === 'services' ? 'Services' : 'Government',
      });
      const raw = categoryIndexMap[cat.slug];
      if (!raw) continue;
      const index = yaml.load(raw) as CategoryIndexData | undefined;
      for (const page of index?.pages ?? []) {
        if (!page.slug) continue;
        entries.push({
          title: page.name,
          description: page.description,
          href: `/${base}/${cat.slug}/${page.slug}`,
          section: cat.category,
        });
      }
    }
  };
  add(serviceCategories, 'services');
  add(governmentCategories, 'government');
  return entries;
}
