
import { CategorizedCss } from '../parsers/cssParser';

export interface TransformedCss {
  globalCss: string;
  // modularCss will be added later
}

/**
 * Transforms categorized CSS into a single global stylesheet.
 * @param categorizedCss - The categorized CSS object.
 * @returns A promise that resolves to a TransformedCss object.
 */
export async function transformCss(categorizedCss: CategorizedCss): Promise<TransformedCss> {
  try {
    // Combine all global CSS content into one string
    const globalCss = categorizedCss.global
      .map(cssFile => `/* From: ${cssFile.filePath} */\n${cssFile.content}`)
      .join('\n\n');

    console.log('Successfully transformed and aggregated global CSS.');

    return {
      globalCss,
    };
  } catch (error) {
    console.error('Error transforming CSS:', error);
    throw error;
  }
}
