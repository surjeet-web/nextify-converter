
#!/usr/bin/env node

import { Command } from 'commander';
import { registerConvertCommand } from './commands/convert';
import { registerInitCommand } from './commands/init';

const program = new Command();

program
  .name('nextify-converter')
  .description('A CLI tool to convert HTML/CSS/JS projects into Next.js applications.')
  .version('1.0.0');

// Register all commands
registerConvertCommand(program);
registerInitCommand(program);
// Other commands like 'preview' will be registered here

program.parse(process.argv);
