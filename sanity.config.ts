// import { defineConfig } from 'sanity';
// import { visionTool } from '@sanity/vision';
// import { deskTool } from 'sanity/desk';
// import schemas from "@/src/app/studio/schemas"; // adjust if needed

// export default defineConfig({
//   name: 'default',
//   title: 'My Studio',
//   projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
//   dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
//   basePath: '/studio',
//   plugins: [deskTool(), visionTool()],
//   schema: {
//     types: schemas,
//   },
// });


import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import { visionTool } from '@sanity/vision';
import schemas from '@/src/app/studio/schemas';

export default defineConfig({
  name: 'default',
  title: 'My Studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  basePath: '/studio',
  plugins: [deskTool(), visionTool()],
  schema: {
    types: schemas,
  },
});
