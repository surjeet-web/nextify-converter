
import * as fs from 'fs-extra';
import * as path from 'path';

export interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: FileNode[];
  content?: string;
}

/**
 * Recursively reads the structure and content of a directory.
 * @param dirPath The path to the directory.
 * @param rootPath The root path to make file paths relative.
 * @returns A promise that resolves to a FileNode representing the directory.
 */
export async function getProjectStructure(dirPath: string, rootPath: string = dirPath): Promise<FileNode[]> {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  const files: FileNode[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    const relativePath = path.relative(rootPath, fullPath);

    if (entry.isDirectory()) {
      files.push({
        name: entry.name,
        path: relativePath,
        type: 'directory',
        children: await getProjectStructure(fullPath, rootPath),
      });
    } else {
      // Only read content for text-based files for preview
      const isTextFile = [ '.js', '.ts', '.jsx', '.tsx', '.json', '.css', '.md', '.html' ].includes(path.extname(entry.name));
      const content = isTextFile ? await fs.readFile(fullPath, 'utf-8') : undefined;

      files.push({
        name: entry.name,
        path: relativePath,
        type: 'file',
        content,
      });
    }
  }

  return files;
}
