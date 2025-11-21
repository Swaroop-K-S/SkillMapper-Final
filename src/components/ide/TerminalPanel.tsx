'use client';

import { useState, useRef, useEffect, KeyboardEvent, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

interface TerminalPanelProps {
  files: string[];
}

const TerminalTabs = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = ['PROBLEMS', 'OUTPUT', 'DEBUG CONSOLE', 'TERMINAL', 'GIT LENS'];
  return (
    <div className="flex items-center gap-4 px-4 text-xs uppercase text-[#969696] select-none">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={cn(
            'py-2 border-b-2',
            activeTab === tab
              ? 'text-white border-[#e7e7e7]'
              : 'border-transparent hover:text-white'
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

const CommandPrompt = () => (
  <div className="flex items-center gap-2">
    <span className="text-green-400">➜</span>
    <span className="text-blue-400">skillmapper</span>
    <span className="text-yellow-400">git:(main)</span>
    <span className="text-red-500">✗</span>
  </div>
);

export default function TerminalPanel({ files }: TerminalPanelProps) {
  const [activeTab, setActiveTab] = useState('TERMINAL');
  const [history, setHistory] = useState<ReactNode[]>([]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [history]);

  const handleCommand = (command: string) => {
    const newHistory = [...history];

    // Add command to history
    newHistory.push(
      <div key={history.length} className="flex items-center gap-2">
        <CommandPrompt />
        <span>{command}</span>
      </div>
    );
    
    // Simulate output
    switch(command.trim().toLowerCase()) {
        case 'npm start':
            newHistory.push(<div key={history.length + 1} className="pl-4">{'>'} skillmapper@0.1.0 start...</div>);
            newHistory.push(<div key={history.length + 2} className="pl-4 text-green-400">Ready on http://localhost:3000</div>);
            break;
        case 'ls':
            newHistory.push(<div key={history.length + 1} className="grid grid-cols-3 gap-x-4 pl-4">{files.map(f => <span key={f}>{f}</span>)}</div>);
            break;
        case 'clear':
            newHistory.length = 0; // Clear history
            break;
        case '':
            break; // Do nothing for empty command
        default:
             newHistory.push(<div key={history.length + 1} className="pl-4 text-red-400">zsh: command not found: {command}</div>);
    }
    
    setHistory(newHistory);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="h-48 w-full bg-[#1e1e1e] border-t border-[#3c3c3c] flex flex-col font-mono text-sm">
      <TerminalTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-2 space-y-1" onClick={() => inputRef.current?.focus()}>
            {history.map((line, index) => (
                <div key={index}>{line}</div>
            ))}
            <div className="flex items-center gap-2">
                <CommandPrompt />
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent border-none outline-none text-white flex-1"
                    autoFocus
                    spellCheck="false"
                />
            </div>
        </div>
      </ScrollArea>
    </div>
  );
}
