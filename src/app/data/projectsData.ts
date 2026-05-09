import { residentialVilla } from './projects/residential-villa';
import { interiorRenovation } from './projects/interior-renovation';
import { constructionSite } from './projects/construction-site';
import { modernOfficeComplex  } from './projects/modern-office-complex';

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string; // in square meters (m²)
  description: string;
  mainImage: string;
  gallery: string[];
  features: string[];
  client: string;
}

// Import all projects from separate files
export const projectsData: Project[] = [
  residentialVilla,
  interiorRenovation,
  constructionSite,
  modernOfficeComplex
];