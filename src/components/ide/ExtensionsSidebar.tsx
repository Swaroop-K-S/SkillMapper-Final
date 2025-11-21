'use client';

import {
  Code,
  Palette,
  Search,
  Settings,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const EXTENSION_DATA = [
  {
    name: 'Prettier - Code formatter',
    publisher: 'Prettier',
    description: 'The opinionated code formatter.',
    icon: Code,
    installed: true,
    category: 'formatter',
  },
  {
    name: 'ESLint',
    publisher: 'Microsoft',
    description: 'Integrates ESLint into VS Code.',
    icon: Code,
    installed: true,
    category: 'linter',
  },
  {
    name: 'Dracula Official',
    publisher: 'Dracula Theme',
    description: 'The official Dracula theme.',
    icon: Palette,
    installed: false,
    category: 'theme',
    themeName: 'dracula', // Custom property for our logic
  },
  {
    name: 'GitHub Copilot',
    publisher: 'GitHub',
    description: 'Your AI pair programmer.',
    icon: Zap,
    installed: false,
    category: 'ai',
  },
];

interface ExtensionsSidebarProps {
  onThemeChange: (theme: string) => void;
}

const ExtensionItem = ({
  extension,
  onThemeChange,
}: {
  extension: (typeof EXTENSION_DATA)[0];
  onThemeChange: (theme: string) => void;
}) => (
  <div className="flex items-start gap-3 p-2 rounded-md hover:bg-[#2a2d2e]/50">
    <div className="p-2 bg-[#2a2d2e] rounded-md">
      <extension.icon className="h-6 w-6" />
    </div>
    <div className="flex-1">
      <p className="text-sm font-semibold">{extension.name}</p>
      <p className="text-xs text-[#7d7d7d]">{extension.description}</p>
      <div className="flex items-center gap-2 mt-1">
        <Badge variant="secondary" className="text-xs">
          {extension.publisher}
        </Badge>
        <ShieldCheck className="h-4 w-4 text-blue-500" />
      </div>
    </div>
    {extension.installed ? (
      <Button variant="ghost" size="icon" className="h-8 w-8">
        <Settings className="h-4 w-4" />
      </Button>
    ) : (
      <Button
        variant="secondary"
        size="sm"
        className="bg-blue-600 hover:bg-blue-700 text-white"
        onClick={() => {
          if (extension.category === 'theme' && extension.themeName) {
            onThemeChange(extension.themeName);
          }
        }}
      >
        Install
      </Button>
    )}
  </div>
);

export default function ExtensionsSidebar({ onThemeChange }: ExtensionsSidebarProps) {
  return (
    <div className="h-full flex flex-col bg-[#252526] w-64">
      <div className="p-2 border-b border-black/30">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7d7d7d]" />
          <Input
            placeholder="Search Extensions"
            className="bg-[#3c3c3c] border-transparent pl-8 h-9"
          />
        </div>
      </div>
      <div className="p-2">
        <p className="text-xs font-bold uppercase text-[#7d7d7d]">Installed</p>
      </div>
      <div className="px-2">
        {EXTENSION_DATA.filter((ext) => ext.installed).map((ext) => (
          <ExtensionItem key={ext.name} extension={ext} onThemeChange={onThemeChange} />
        ))}
      </div>
      <Separator className="my-2 bg-black/30" />
      <div className="p-2">
        <p className="text-xs font-bold uppercase text-[#7d7d7d]">
          Popular
        </p>
      </div>
      <div className="flex-1 px-2 overflow-y-auto">
        {EXTENSION_DATA.filter((ext) => !ext.installed).map((ext) => (
          <ExtensionItem key={ext.name} extension={ext} onThemeChange={onThemeChange} />
        ))}
      </div>
    </div>
  );
}
