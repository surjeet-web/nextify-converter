
import { Command } from 'commander';
import * as path from 'path';
import * as fs from 'fs-extra';
import { runConversionPipeline } from '../../server/pipeline';

export function registerConvertCommand(program: Command) {
  program
    .command('convert <source> [output]')
    .description('Convert a source project (directory or index.html) to a Next.js app.')
    .action(async (source: string, output?: string) => {
      try {
        const sourcePath = path.resolve(process.cwd(), source);
        const outputDir = path.resolve(process.cwd(), output || `nextify-output-${Date.now()}`);

        console.log(`Starting conversion...`);
        console.log(`Source: ${sourcePath}`);
        console.log(`Output: ${outputDir}`);

        let htmlFilePath: string;

        // Check if source is a directory or a file
        const stats = await fs.stat(sourcePath);
        if (stats.isDirectory()) {
          htmlFilePath = path.join(sourcePath, 'index.html');
          if (!fs.existsSync(htmlFilePath)) {
            throw new Error(`index.html not found in source directory: ${sourcePath}`);
          }
        } else if (stats.isFile() && path.basename(sourcePath).match(/\.html?$/)) {
          htmlFilePath = sourcePath;
        } else {
          throw new Error('Source must be a directory or an HTML file.');
        }

        await runConversionPipeline({ htmlFilePath, outputDir });

        console.log('\nConversion complete!');
        console.log(`Next.js project created at: ${outputDir}`);

      } catch (error) {
        console.error('\nAn error occurred during the CLI conversion process:', error);
        process.exit(1);
      }
    });
}
