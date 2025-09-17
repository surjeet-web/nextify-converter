import { parseHtml } from '@/server/parsers/htmlParser';
import { parseCss } from '@/server/parsers/cssParser';
import { parseJs } from '@/server/parsers/jsParser';
import * as fs from 'fs-extra';
import * as path from 'path';

const TEST_ASSETS_DIR = path.resolve(__dirname, 'assets');

describe('Parsers', () => {

  beforeAll(() => {
    fs.ensureDirSync(TEST_ASSETS_DIR);
    // HTML file
    const htmlContent = `<html><head><link rel="stylesheet" href="style.css"><style>body { color: red; }</style></head><body><h1>Hello</h1><script src="script.js"></script><script>console.log('inline');</script></body></html>`;
    fs.writeFileSync(path.join(TEST_ASSETS_DIR, 'test.html'), htmlContent);
    // CSS file
    const cssContent = `h1 { font-size: 2rem; }`;
    fs.writeFileSync(path.join(TEST_ASSETS_DIR, 'style.css'), cssContent);
    // JS file
    const jsContent = `const x = 1;`;
    fs.writeFileSync(path.join(TEST_ASSETS_DIR, 'script.js'), jsContent);
  });

  afterAll(() => {
    fs.removeSync(TEST_ASSETS_DIR);
  });

  describe('HTML Parser', () => {
    it('should parse HTML and extract components correctly', async () => {
      const filePath = path.join(TEST_ASSETS_DIR, 'test.html');
      const parsedHtml = await parseHtml(filePath);
      expect(parsedHtml.bodyContent).toContain('<h1>Hello</h1>');
      expect(parsedHtml.styleTags[0]).toContain('body { color: red; }');
      expect(parsedHtml.linkedStylesheets[0]).toBe('style.css');
      expect(parsedHtml.scriptTags[0]).toContain('console.log(\'inline\');');
      expect(parsedHtml.linkedScripts[0]).toBe('script.js');
    });
  });

  describe('CSS Parser', () => {
    it('should parse CSS files and categorize them', async () => {
      const cssPaths = ['style.css'];
      const categorizedCss = await parseCss(cssPaths, TEST_ASSETS_DIR);
      expect(categorizedCss.global).toHaveLength(1);
      expect(categorizedCss.global[0].content).toContain('h1 { font-size: 2rem; }');
      expect(categorizedCss.modular).toHaveLength(0);
    });
  });

  describe('JS Parser', () => {
    it('should parse a JavaScript file and return an AST', async () => {
      const filePath = path.join(TEST_ASSETS_DIR, 'script.js');
      const ast = await parseJs(filePath);
      expect(ast.type).toBe('File');
      expect(ast.program.body[0].type).toBe('VariableDeclaration');
    });
  });
});