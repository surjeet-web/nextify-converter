
import * as cheerio from 'cheerio';
import { promises as fs } from 'fs';

export interface ParsedHtml {
  bodyContent: string;
  styleTags: string[];
  scriptTags: string[];
  linkedStylesheets: string[];
  linkedScripts: string[];
}

/**
 * Parses an HTML file and extracts its components.
 * @param filePath - The path to the HTML file.
 * @returns A promise that resolves to a ParsedHtml object.
 */
export async function parseHtml(filePath: string): Promise<ParsedHtml> {
  try {
    const htmlContent = await fs.readFile(filePath, 'utf-8');
    const $ = cheerio.load(htmlContent);

    const bodyContent = $('body').html() || '';
    const styleTags: string[] = [];
    const scriptTags: string[] = [];
    const linkedStylesheets: string[] = [];
    const linkedScripts: string[] = [];

    // Extract inline styles
    $('style').each((_, element) => {
      styleTags.push($(element).html() || '');
    });

    // Extract inline scripts
    $('script:not([src])').each((_, element) => {
      scriptTags.push($(element).html() || '');
    });

    // Extract linked stylesheets
    $('link[rel="stylesheet"]').each((_, element) => {
      const href = $(element).attr('href');
      if (href) {
        linkedStylesheets.push(href);
      }
    });

    // Extract linked scripts
    $('script[src]').each((_, element) => {
      const src = $(element).attr('src');
      if (src) {
        linkedScripts.push(src);
      }
    });

    console.log(`Parsed ${filePath}: Found ${styleTags.length} inline styles, ${scriptTags.length} inline scripts, ${linkedStylesheets.length} stylesheets, and ${linkedScripts.length} scripts.`);

    return {
      bodyContent,
      styleTags,
      scriptTags,
      linkedStylesheets,
      linkedScripts,
    };
  } catch (error) {
    console.error(`Error parsing HTML file at ${filePath}:`, error);
    throw error;
  }
}
