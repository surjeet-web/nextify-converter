'use client';

import UploadBox from '../components/UploadBox';
import Preview from './preview/page'; // Assuming Preview component is in this path
import { useState } from 'react';

// Define the FileNode type to match the backend
export interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: FileNode[];
  content?: string;
}

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [convertedProject, setConvertedProject] = useState<FileNode[] | null>(null);
  const [downloadId, setDownloadId] = useState<string | null>(null);

  const handleConversion = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setConvertedProject(null);

    const formData = new FormData();
    formData.append('project', file);

    try {
      const response = await fetch('http://localhost:3001/api/convert', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Conversion failed');
      }

      const result = await response.json();
      setConvertedProject(result.projectStructure);
      setDownloadId(result.downloadId);

    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!downloadId) return;
    window.location.href = `http://localhost:3001/api/download/${downloadId}`;
  };

  if (convertedProject) {
    return <Preview projectStructure={convertedProject} onDownload={handleDownload} />;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex flex-col">
        <h1 className="text-4xl font-bold mb-8">Nextify Converter</h1>
        <p className="text-lg text-gray-400 mb-12">Upload your project as a .zip file to convert it to a Next.js application.</p>
        <UploadBox onFileSelect={handleConversion} isLoading={isLoading} />
        {error && <p className="text-red-500 mt-4">Error: {error}</p>}
      </div>
    </main>
  );
}