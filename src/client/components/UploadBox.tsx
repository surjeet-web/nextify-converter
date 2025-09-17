
'use client';

import { useState, useCallback } from 'react';

interface UploadBoxProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

export default function UploadBox({ onFileSelect, isLoading }: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  }, [onFileSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div
      className={`w-full max-w-lg p-8 border-2 border-dashed rounded-lg text-center cursor-pointer transition-colors ${isDragging ? 'border-blue-500 bg-gray-800' : 'border-gray-600 hover:border-gray-400'}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => document.getElementById('file-upload')?.click()}
    >
      <input
        type="file"
        id="file-upload"
        className="hidden"
        accept=".zip"
        onChange={handleChange}
        disabled={isLoading}
      />
      {isLoading ? (
        <div>
          <p className="text-lg">Converting... Please wait.</p>
          {/* You can add a spinner here */}
        </div>
      ) : (
        <div>
          <p className="text-lg">Drag & drop your .zip file here</p>
          <p className="text-sm text-gray-400">or click to select a file</p>
        </div>
      )}
    </div>
  );
}
