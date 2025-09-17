
'use client';

import { useState } from 'react';
import FileTree from '../../components/FileTree';
import CodePreview from '../../components/CodePreview';
import { FileNode } from '../page'; // Import the type from the main page

interface PreviewProps {
  projectStructure: FileNode[];
  onDownload: () => void;
}

export default function Preview({ projectStructure, onDownload }: PreviewProps) {
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);

  const handleFileSelect = (file: FileNode) => {
    if (file.type === 'file') {
      setSelectedFile(file);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <header className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
        <h1 className="text-2xl font-bold">Conversion Preview</h1>
        <button
          onClick={onDownload}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-semibold transition-colors"
        >
          Download Project (.zip)
        </button>
      </header>
      <main className="flex flex-grow overflow-hidden">
        <div className="w-1/4 h-full overflow-y-auto p-4 bg-gray-800 border-r border-gray-700">
          <h2 className="text-lg font-semibold mb-4">Project Files</h2>
          <FileTree files={projectStructure} onFileSelect={handleFileSelect} />
        </div>
        <div className="w-3/4 h-full overflow-y-auto">
          <CodePreview file={selectedFile} />
        </div>
      </main>
    </div>
  );
}
