
'use client';

import Editor from '@monaco-editor/react';
import { FileNode } from '../app/page';

interface CodePreviewProps {
  file: FileNode | null;
}

const CodePreview = ({ file }: CodePreviewProps) => {
  if (!file || file.content === undefined) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>Select a file to view its content</p>
      </div>
    );
  }

  const getLanguage = (fileName: string) => {
    const extension = fileName.split('.').pop();
    switch (extension) {
      case 'js':
      case 'jsx':
        return 'javascript';
      case 'ts':
      case 'tsx':
        return 'typescript';
      case 'css':
        return 'css';
      case 'json':
        return 'json';
      case 'html':
        return 'html';
      default:
        return 'plaintext';
    }
  };

  return (
    <Editor
      height="100%"
      language={getLanguage(file.name)}
      value={file.content}
      theme="vs-dark"
      options={{ readOnly: true, minimap: { enabled: false } }}
    />
  );
};

export default CodePreview;
