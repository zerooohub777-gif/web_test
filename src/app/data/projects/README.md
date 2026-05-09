# Project Files - How to Edit

Each project is in its own separate file for easy editing. You can find them here:

## Project Files Location

```
/src/app/data/projects/
├── modern-office-complex.ts
├── residential-villa.ts
├── interior-renovation.ts
└── construction-site.ts
```

## How to Edit a Project

Open any project file and edit the following fields:

### Basic Information
- **title**: The project name
- **category**: Project type (Commercial, Residential, Interior, etc.)
- **location**: Where the project is located
- **year**: Year completed
- **area**: Size in square meters (m²)
- **client**: Client name

### Description
- **description**: A detailed paragraph about the project

### Features
- **features**: A list of key features (array of strings)
  - Add or remove items from the list
  - Each item is a separate feature

### Images
- **mainImage**: The main project image URL (shown on cards and detail page)
- **gallery**: Array of image URLs for the project gallery
  - Add or remove images from this list

## Example: Editing Modern Office Complex

Open `/src/app/data/projects/modern-office-complex.ts`

```typescript
export const modernOfficeComplex: Project = {
  id: 'modern-office-complex',  // Don't change this
  
  // EDIT THESE FIELDS:
  title: 'Your New Project Title',
  category: 'Commercial',
  location: 'Your Location',
  year: '2024',
  area: '15,000 m²',
  client: 'Your Client Name',
  
  description: 'Your project description here...',
  
  features: [
    'Feature 1',
    'Feature 2',
    'Feature 3'
  ],
  
  mainImage: 'your-image-url.jpg',
  gallery: [
    'gallery-image-1.jpg',
    'gallery-image-2.jpg'
  ]
};
```

## Adding a New Project

1. Create a new file in `/src/app/data/projects/your-project-name.ts`
2. Copy the structure from an existing project file
3. Change the `id` to a unique kebab-case name (e.g., 'new-project-name')
4. Edit all the fields
5. Import it in `/src/app/data/projectsData.ts`:

```typescript
import { yourProjectName } from './projects/your-project-name';

export const projectsData: Project[] = [
  modernOfficeComplex,
  residentialVilla,
  interiorRenovation,
  constructionSite,
  yourProjectName  // Add your new project here
];
```

## Important Notes

- **Don't change** the `id` field unless you know what you're doing
- Keep the file structure and TypeScript syntax intact
- Image URLs should be full URLs or relative paths
- Area should include the unit (m²)
- Features array can have any number of items
- Gallery array can have any number of images

## Need Help?

If you encounter any issues, make sure:
1. All strings are in quotes: `'like this'`
2. Array items are separated by commas
3. The last item in an array doesn't have a trailing comma
4. All brackets and braces are properly closed
