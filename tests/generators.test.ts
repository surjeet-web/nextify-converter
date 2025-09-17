import { scaffoldNextProject } from '@/server/generators/scaffold';
import { generateRoute } from '@/server/generators/routes';
import * as fs from 'fs-extra';
import * as path from 'path';

const TEST_OUTPUT_DIR = path.resolve(__dirname, 'test-output');
const TEMPLATE_DIR = path.resolve(__dirname, '../templates');

describe('Generators', () => {

  beforeEach(() => {
    // Ensure the output directory is clean before each test
    fs.emptyDirSync(TEST_OUTPUT_DIR);
  });

  afterAll(() => {
    // Clean up the output directory after all tests
    fs.removeSync(TEST_OUTPUT_DIR);
  });

  describe('Scaffold Generator', () => {
    it('should copy the template directory to the output directory', async () => {
      await scaffoldNextProject(TEMPLATE_DIR, TEST_OUTPUT_DIR);
      
      // Check if key files from the template exist in the output
      expect(fs.existsSync(path.join(TEST_OUTPUT_DIR, 'package.json'))).toBe(true);
      expect(fs.existsSync(path.join(TEST_OUTPUT_DIR, 'app', 'layout.tsx'))).toBe(true);
      expect(fs.existsSync(path.join(TEST_OUTPUT_DIR, 'public'))).toBe(true);
    });
  });

  describe('Route Generator', () => {
    it('should create a new page.tsx file with the correct JSX content', async () => {
      // First, scaffold a project to have the directory structure
      await scaffoldNextProject(TEMPLATE_DIR, TEST_OUTPUT_DIR);

      const jsxContent = '<div><h1>Hello from the generated route!</h1></div>';
      await generateRoute(TEST_OUTPUT_DIR, '/', jsxContent);

      const pagePath = path.join(TEST_OUTPUT_DIR, 'app', 'page.tsx');
      expect(fs.existsSync(pagePath)).toBe(true);

      const pageContent = fs.readFileSync(pagePath, 'utf-8');
      expect(pageContent).toContain(jsxContent);
      expect(pageContent).toContain('export default function HomePage()');
    });
  });

});