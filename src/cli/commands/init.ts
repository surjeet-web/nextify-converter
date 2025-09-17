
import { Command } from 'commander';
import * as path from 'path';
import * as fs from 'fs-extra';

const TEMPLATE_DIR = path.resolve(__dirname, '../../templates');

export function registerInitCommand(program: Command) {
  program
    .command('init [output-dir]')
    .description('Initialize a new Next.js project from the boilerplate template.')
    .action(async (outputDir: string = 'next-app') => {
      const targetDir = path.resolve(process.cwd(), outputDir);
      console.log(`Initializing new Next.js project in: ${targetDir}`);

      try {
        if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
          throw new Error(`Output directory ${targetDir} is not empty.`);
        }

        await fs.ensureDir(targetDir);
        await fs.copy(TEMPLATE_DIR, targetDir);

        console.log('\nProject initialized successfully!');
        console.log(`To get started, run:
          cd ${outputDir}
          npm install
          npm run dev
        `);

      } catch (error) {
        console.error('\nAn error occurred during initialization:', error);
        process.exit(1);
      }
    });
}
