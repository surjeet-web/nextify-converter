
import { promises as fs } from 'fs';
import * as parser from '@babel/parser';
import { File } from '@babel/types';

/**
 * Parses a JavaScript file and returns its AST.
 * @param filePath - The path to the JavaScript file.
 * @returns A promise that resolves to the Babel AST File node.
 */
export async function parseJs(filePath: string): Promise<File> {
  try {
    const jsContent = await fs.readFile(filePath, 'utf-8');

    const ast = parser.parse(jsContent, {
      sourceType: 'module',
      plugins: [
        'jsx', // Enable JSX parsing
        'typescript', // Enable TypeScript parsing
        'classProperties',
        'objectRestSpread',
      ],
    });

    console.log(`Successfully parsed JavaScript and generated AST for: ${filePath}`);

    return ast;
  } catch (error) {
    console.error(`Error parsing JavaScript file at ${filePath}:`, error);
    throw error;
  }
}
