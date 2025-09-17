
import { promises as fs } from 'fs';
import * as path from 'path';

/**
 * Creates a new page route in the Next.js project.
 * @param outputDir - The root directory of the generated Next.js project.
 * @param routePath - The path for the new route (e.g., '/' or '/about').
 * @param jsxContent - The JSX content for the page.
 * @returns A promise that resolves when the route file is written.
 */
export async function generateRoute(
  outputDir: string,
  routePath: string,
  jsxContent: string
): Promise<void> {
  try {
    // For the root route, we'll create/replace app/page.tsx
    if (routePath === '/') {
      const pagePath = path.join(outputDir, 'app', 'page.tsx');

      // A simple template for the page component
      const pageContent = `
export default function HomePage() {
  return (
    <>
      ${jsxContent}
    </>
  );
}
`;

      await fs.writeFile(pagePath, pageContent, 'utf-8');
      console.log(`Generated route for / at ${pagePath}`);
    } else {
      // Logic for non-root routes can be added here later
      console.log(`Skipping non-root route: ${routePath}`);
    }
  } catch (error) {
    console.error(`Error generating route for ${routePath}:`, error);
    throw error;
  }
}
