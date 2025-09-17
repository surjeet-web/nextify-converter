
'use client';

import { useState } from 'react';
import { FileNode } from '../app/page';

interface FileTreeProps {
  files: FileNode[];
  onFileSelect: (file: FileNode) => void;
}

const FileTree = ({ files, onFileSelect }: FileTreeProps) => {
  return (
    <ul>
      {files.map((file) => (
        <FileEntry key={file.path} file={file} onFileSelect={onFileSelect} />
      ))}
    </ul>
  );
};

const FileEntry = ({ file, onFileSelect }: { file: FileNode; onFileSelect: (file: FileNode) => void; }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (file.type === 'directory') {
      setIsOpen(!isOpen);
    }
    onFileSelect(file);
  };

  return (
    <li className="my-1">
      <div onClick={handleToggle} className="cursor-pointer flex items-center hover:bg-gray-700 p-1 rounded">
        <span className="mr-2">{file.type === 'directory' ? (isOpen ? 'â–¼' : 'â–º') : 'ðŸ“„'}</span>
        <span>{file.name}</span>
      </div>
      {isOpen && file.children && (
        <ul className="pl-4 border-l border-gray-600">
          <FileTree files={file.children} onFileSelect={onFileSelect} />
        </ul>
      )}
    </li>
  );
};

export default FileTree;
