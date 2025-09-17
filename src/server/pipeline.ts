
import * as path from 'path';
import { parseHtml } from './parsers/htmlParser';
import { convertHtmlToJsx } from './transformers/htmlToJsx';
import { scaffoldNextProject } from './generators/scaffold';
import { generateRoute } from './generators/routes';
import { parseCss } from './parsers/cssParser';
import { transformCss } from './transformers/cssTransformer';
import { promises as fs } from 'fs';

// Define paths relative to the project root
const TEMPLATE_DIR = path.resolve(process.cwd(), 'templates');

export interface ConversionOptions {
  htmlFilePath: string;
  outputDir: string;
}

/**
 * Runs the full conversion pipeline for a single HTML file.
 * @param options - The conversion options.
 * @returns A promise that resolves when the conversion is complete.
 */
export async function runConversionPipeline(options: ConversionOptions): Promise<void> {
  try {
    console.log('Starting conversion pipeline...');
    const { htmlFilePath, outputDir } = options;
    const sourceDir = path.dirname(htmlFilePath);

    // 1. Parse the source HTML file
    const parsedHtml = await parseHtml(htmlFilePath);

    // 2. Parse linked CSS files
    const categorizedCss = await parseCss(parsedHtml.linkedStylesheets, sourceDir);

    // 3. Transform HTML to JSX
    const jsxContent = await convertHtmlToJsx(parsedHtml.bodyContent);

    // 4. Transform CSS
    const transformedCss = await transformCss(categorizedCss);

    // 5. Scaffold the new Next.js project
    await scaffoldNextProject(TEMPLATE_DIR, outputDir);

    // 6. Generate the main route with the converted JSX
    await generateRoute(outputDir, '/', jsxContent);

    // 7. Write the global CSS file
    const globalCssPath = path.join(outputDir, 'app', 'globals.css');
    await fs.writeFile(globalCssPath, transformedCss.globalCss, 'utf-8');
    console.log(`Wrote global CSS to ${globalCssPath}`);

    console.log('Conversion pipeline completed successfully!');
  } catch (error) {
    console.error('An error occurred during the conversion pipeline:', error);
    throw error;
  }
}
