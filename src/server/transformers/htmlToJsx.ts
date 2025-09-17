import parse from 'html-react-parser';
import { renderToStaticMarkup } from 'react-dom/server';

/**
 * Converts an HTML string to a JSX string.
 * @param htmlContent - The HTML content to convert.
 * @returns A promise that resolves to the JSX string.
 */
export async function convertHtmlToJsx(htmlContent: string): Promise<string> {
  try {
    const reactElement = parse(htmlContent);
    // The parser returns React elements. We need to convert them back to a string for our use case.
    // This is a limitation of this library for our specific goal of generating source files.
    const jsxContent = renderToStaticMarkup(reactElement as React.ReactElement);
    console.log('Successfully converted HTML content to JSX using html-react-parser.');
    return jsxContent;
  } catch (error) {
    console.error('Error converting HTML to JSX:', error);
    throw error;
  }
}