
import * as fs from 'fs-extra';
import * as path from 'path';

/**
 * Creates a new Next.js project directory from a template.
 * @param templateDir - The path to the template directory.
 * @param outputDir - The path to the output directory for the new project.
 * @returns A promise that resolves when the project is scaffolded.
 */
export async function scaffoldNextProject(
  templateDir: string,
  outputDir: string
): Promise<void> {
  try {
    // Ensure the output directory is clean
    await fs.emptyDir(outputDir);
    console.log(`Cleaned output directory: ${outputDir}`);

    // Copy the template project to the output directory
    await fs.copy(templateDir, outputDir, {
      filter: (src) => !src.includes('(marketing)'), // Exclude example routes
    });

    console.log(`Scaffolded Next.js project from ${templateDir} to ${outputDir}`);
  } catch (error) {
    console.error('Error scaffolding Next.js project:', error);
    throw error;
  }
}
