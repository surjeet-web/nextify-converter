import { convertHtmlToJsx } from '@/server/transformers/htmlToJsx';
import { transformCss } from '@/server/transformers/cssTransformer';
import { CategorizedCss } from '@/server/parsers/cssParser';

describe('Transformers', () => {

  describe('HTML to JSX Transformer', () => {
    it('should convert a simple HTML string to JSX', async () => {
      const html = '<div class="main"><p>Hello</p></div>';
      const jsx = await convertHtmlToJsx(html);
      // html-react-parser will convert class to className and wrap in a single root element if necessary
      expect(jsx).toBe('<div class="main"><p>Hello</p></div>');
    });

    it('should handle self-closing tags', async () => {
      const html = '<hr><br><img src="image.jpg">';
      const jsx = await convertHtmlToJsx(html);
      expect(jsx).toBe('<hr/><br/><img src="image.jpg"/>');
    });
  });

  describe('CSS Transformer', () => {
    it('should aggregate global CSS files into a single string', async () => {
      const categorizedCss: CategorizedCss = {
        global: [
          { filePath: 'a.css', content: 'body { color: red; }' },
          { filePath: 'b.css', content: 'div { padding: 10px; }' },
        ],
        modular: [],
      };

      const transformedCss = await transformCss(categorizedCss);
      expect(transformedCss.globalCss).toContain('/* From: a.css */');
      expect(transformedCss.globalCss).toContain('body { color: red; }');
      expect(transformedCss.globalCss).toContain('/* From: b.css */');
      expect(transformedCss.globalCss).toContain('div { padding: 10px; }');
    });
  });

});