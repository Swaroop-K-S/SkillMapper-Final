
'use client';

import { useState, useEffect, DragEvent } from 'react';
import {
  FileText,
  Search,
  GitFork,
  Puzzle,
  Settings,
  X,
  ChevronRight,
  MoreHorizontal,
  Bell,
  GitBranch,
  AlertCircle,
  CheckCircle,
  Circle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import CodeEditor from './CodeEditor';
import ExtensionsSidebar from './ExtensionsSidebar';
import { FileExplorer, MockFile } from './FileExplorer';
import TerminalPanel from './TerminalPanel';


const FILES: Record<string, MockFile> = {
  'src/App.tsx': {
    name: 'App.tsx',
    language: 'typescript',
    content: `import React from 'react';
import './styles.css';

export default function App() {
  return (
    <div className="App">
      <h1>Hello, SkillMapper!</h1>
      <h2>Start editing to see some magic happen.</h2>
    </div>
  );
}`,
  },
  'src/styles.css': {
    name: 'styles.css',
    language: 'css',
    content: `.App {
  font-family: sans-serif;
  text-align: center;
  background-color: #282c34;
  color: white;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}`,
  },
  'package.json': {
    name: 'package.json',
    language: 'json',
    content: `{
  "name": "react-starter",
  "version": "1.0.0",
  "description": "A simple React project.",
  "main": "src/index.js",
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  }
}`,
  },
};


// --- Sub-components to keep the main component clean ---

const TitleBar = () => (
  <div className="h-8 bg-[#3c3c3c] flex items-center px-3 justify-between select-none text-xs shrink-0">
    <div className="flex items-center gap-2">
      {/* Mac-style window controls */}
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
        <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
        <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
      </div>
      <div className="flex items-center gap-4 ml-4 text-[#cccccc]">
        <span>File</span>
        <span>Edit</span>
        <span>Selection</span>
        <span>View</span>
        <span>Go</span>
      </div>
    </div>
    <div className="text-center text-[#cccccc]">
      <p>index.tsx - skillmapper-ai - Visual Studio Code</p>
    </div>
    <div className="w-24"></div> {/* Placeholder for right alignment */}
  </div>
);

const ActivityBar = ({ active, setActive }: { active: string; setActive: (id: string) => void }) => {
  const icons = [
    { id: 'files', icon: FileText },
    { id: 'search', icon: Search },
    { id: 'git', icon: GitFork },
    { id: 'extensions', icon: Puzzle },
  ];

  return (
    <div className="w-12 bg-[#333333] flex flex-col items-center justify-between py-2 shrink-0">
      <div className="flex flex-col items-center gap-4">
        {icons.map(({ id, icon: Icon }) => (
          <div key={id} className="relative w-full flex justify-center">
            {active === id && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-white"></div>}
            <button onClick={() => setActive(id)} className={cn('p-2 rounded', active === id ? '' : 'text-[#7d7d7d] hover:text-white')}>
              <Icon className="w-6 h-6" />
            </button>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center gap-4">
        <button className="text-[#7d7d7d] hover:text-white p-2">
          <Settings className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};


const EditorGroup = ({ file, onContentChange, isDirty, theme }: { file: MockFile, onContentChange: (value: string | undefined) => void, isDirty: boolean, theme: string }) => (
  <div className="flex-1 bg-[#1e1e1e] flex flex-col min-h-0">
    {/* Tabs Bar */}
    <div className="h-9 bg-[#252526] flex items-center select-none">
      <div className="h-full flex items-center px-4 bg-[#1e1e1e] text-sm border-t-2 border-[#007acc] relative">
        <span>{file.name}</span>
        {isDirty ? (
            <Circle className="w-3 h-3 ml-2 text-white fill-white" />
        ) : (
            <X className="w-4 h-4 ml-4 cursor-pointer" />
        )}
      </div>
    </div>
    {/* Breadcrumbs */}
    <div className="h-6 flex items-center px-4 text-xs text-[#7d7d7d] select-none">
      <span>src</span>
      <ChevronRight className="w-3 h-3 mx-1" />
      <span className="text-[#cccccc]">{file.name}</span>
    </div>
    {/* Code Area */}
    <div className="flex-1 relative">
      <CodeEditor
        key={file.name} // Force re-mount on file change
        theme={theme}
        language={file.language}
        value={file.content}
        onChange={onContentChange}
      />
    </div>
  </div>
);

const StatusBar = () => (
  <div className="h-6 bg-[#007acc] text-white flex items-center px-3 justify-between text-xs select-none">
    <div className="flex items-center gap-2">
      <GitBranch className="w-4 h-4" />
      <span>main</span>
    </div>
    <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            <span>0</span>
        </div>
         <div className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            <span>0</span>
        </div>
      <Bell className="w-4 h-4" />
    </div>
  </div>
);

export default function VSCodeShell() {
  const [activePanel, setActivePanel] = useState('files');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [editorTheme, setEditorTheme] = useState('vs-dark');
  const [activeFileKey, setActiveFileKey] = useState('src/App.tsx');
  
  const [editorContent, setEditorContent] = useState<string | undefined>(FILES[activeFileKey].content);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 's') {
        event.preventDefault();
        if (isDirty) {
          console.log('Simulating save...');
          // In a real app, you'd save the content here.
          // For now, we'll just update the "original" content to match the editor.
          FILES[activeFileKey].content = editorContent || '';
          setIsDirty(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDirty, activeFileKey, editorContent]);

  const handleActivityClick = (panelId: string) => {
    if (activePanel === panelId && isSidebarOpen) {
      setIsSidebarOpen(false);
    } else {
      setActivePanel(panelId);
      setIsSidebarOpen(true);
    }
  };

  const handleFileSelect = (fileKey: string) => {
    if (isDirty) {
        if (!window.confirm("You have unsaved changes. Are you sure you want to switch files? Your changes will be lost.")) {
            return;
        }
    }
    setActiveFileKey(fileKey);
    setEditorContent(FILES[fileKey].content);
    setIsDirty(false);
  }
  
  const handleEditorChange = (value: string | undefined) => {
    setEditorContent(value);
    if (value !== FILES[activeFileKey].content) {
        setIsDirty(true);
    } else {
        setIsDirty(false);
    }
  }

  const renderSidebarContent = () => {
    if (!isSidebarOpen) return null;

    switch (activePanel) {
        case 'files':
            return (
              <FileExplorer 
                files={FILES}
                activeFile={activeFileKey}
                onFileSelect={handleFileSelect}
              />
            );
        case 'extensions':
            return <ExtensionsSidebar onThemeChange={setEditorTheme} />;
        default:
            return <div className="w-64 bg-[#252526] border-r border-black/30 p-4 text-xs text-[#7d7d7d]">Panel for {activePanel}</div>
    }
  }

  return (
    <div className="h-full w-full bg-[#1e1e1e] text-[#cccccc] flex flex-col overflow-hidden font-sans">
      <TitleBar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex flex-1 overflow-hidden">
            <ActivityBar active={activePanel} setActive={handleActivityClick} />
            {renderSidebarContent()}
            <EditorGroup 
                file={{...FILES[activeFileKey], content: editorContent || ''}}
                onContentChange={handleEditorChange}
                isDirty={isDirty}
                theme={editorTheme}
            />
        </div>
        <TerminalPanel files={Object.keys(FILES)} />
      </div>
      <StatusBar />
    </div>
  );
}
