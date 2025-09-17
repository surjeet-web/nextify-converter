
import { promises as fs } from 'fs';
import * as path from 'path';

export interface ParsedCss {
  filePath: string;
  content: string;
}

export interface CategorizedCss {
  global: ParsedCss[];
  modular: ParsedCss[];
}

/**
 * Reads a CSS file.
 * @param filePath - The path to the CSS file.
 * @returns A promise that resolves to a ParsedCss object.
 */
async function readCssFile(filePath: string): Promise<ParsedCss> {
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return { filePath, content };
  } catch (error) {
    console.error(`Error reading CSS file at ${filePath}:`, error);
    throw error;
  }
}

/**
 * Parses and categorizes CSS files from a list of paths.
 * @param cssPaths - An array of paths to CSS files.
 * @param sourceDir - The source directory to resolve relative paths.
 * @returns A promise that resolves to CategorizedCss object.
 */
export async function parseCss(cssPaths: string[], sourceDir: string): Promise<CategorizedCss> {
  const categorizedCss: CategorizedCss = {
    global: [],
    modular: [],
  };

  for (const cssPath of cssPaths) {
    const fullPath = path.resolve(sourceDir, cssPath);
    const parsedCss = await readCssFile(fullPath);

    // Simple categorization logic: treat all CSS as global for now.
    // This can be expanded to differentiate based on file naming or content.
    categorizedCss.global.push(parsedCss);
  }

  console.log(`Parsed ${cssPaths.length} CSS files: ${categorizedCss.global.length} global, ${categorizedCss.modular.length} modular.`);

  return categorizedCss;
}
