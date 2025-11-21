'use client';

import { FileText, Folder, ChevronRight, FileJson, FileCode2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export type MockFile = {
  name: string;
  language: string;
  content: string;
};

interface FileExplorerProps {
  files: Record<string, MockFile>;
  activeFile: string;
  onFileSelect: (fileKey: string) => void;
}

const getFileIcon = (language: string) => {
  switch (language) {
    case 'typescript':
    case 'javascript':
      return <FileCode2 className="w-4 h-4 mr-2 text-blue-400" />;
    case 'css':
      return <FileCode2 className="w-4 h-4 mr-2 text-purple-400" />;
    case 'json':
      return <FileJson className="w-4 h-4 mr-2 text-yellow-400" />;
    default:
      return <FileText className="w-4 h-4 mr-2" />;
  }
};

export function FileExplorer({ files, activeFile, onFileSelect }: FileExplorerProps) {
  const [isSrcOpen, setIsSrcOpen] = useState(true);

  const fileEntries = Object.entries(files);
  const srcFiles = fileEntries.filter(([key]) => key.startsWith('src/'));
  const rootFiles = fileEntries.filter(([key]) => !key.startsWith('src/'));

  return (
    <div className="w-64 bg-[#252526] border-r border-black/30 flex flex-col text-sm">
      <div className="p-2 text-xs font-bold uppercase tracking-wider text-[#cccccc] select-none">
        Explorer
      </div>

      {/* SRC Folder */}
      <div
        className="flex items-center px-2 py-1 text-sm font-semibold cursor-pointer hover:bg-white/5"
        onClick={() => setIsSrcOpen(!isSrcOpen)}
      >
        <ChevronRight
          className={cn(
            'w-4 h-4 mr-1 transition-transform duration-150',
            isSrcOpen && 'transform rotate-90'
          )}
        />
        <Folder className="w-4 h-4 mr-2 text-yellow-600" />
        <span>src</span>
      </div>
      {isSrcOpen && (
        <div className="pl-6 space-y-1">
          {srcFiles.map(([key, file]) => (
            <div
              key={key}
              onClick={() => onFileSelect(key)}
              className={cn(
                'flex items-center p-1 rounded-sm cursor-pointer hover:bg-white/10',
                activeFile === key && 'bg-[#37373d] text-white'
              )}
            >
              {getFileIcon(file.language)}
              <span>{file.name}</span>
            </div>
          ))}
        </div>
      )}

       {/* Root Files */}
       <div className="mt-2 space-y-1 px-2">
            {rootFiles.map(([key, file]) => (
                 <div
                    key={key}
                    onClick={() => onFileSelect(key)}
                    className={cn(
                        'flex items-center p-1 rounded-sm cursor-pointer hover:bg-white/10',
                        activeFile === key && 'bg-[#37373d] text-white'
                    )}
                    >
                    {getFileIcon(file.language)}
                    <span>{file.name}</span>
                </div>
            ))}
       </div>
    </div>
  );
}
