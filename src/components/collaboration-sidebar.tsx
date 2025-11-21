
'use client';

import {
  File,
  Mic,
  MicOff,
  Send,
  Share,
  Video,
  VideoOff,
  Phone,
  MessageSquare,
  Users,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

const mockMessages = [
  { user: 'Casey', text: 'Hey team, I just pushed the final designs for the checkout page.', time: '10:30 AM', avatarId: 'user-avatar-3' },
  { user: 'Jordan', text: 'Great, I\'ll pull them now and start on the backend logic.', time: '10:31 AM', avatarId: 'user-avatar-2' },
  { user: 'Alex', text: 'Looks good @Casey! One quick question, is the promo code field optional?', time: '10:35 AM', avatarId: 'user-avatar-1' },
];

const mockFiles = [
    { name: 'final_designs.fig', type: 'Figma', size: '5.2 MB', user: 'Casey' },
    { name: 'api_schema.json', type: 'JSON', size: '12 KB', user: 'Jordan' },
    { name: 'component_library.zip', type: 'ZIP', size: '12.8 MB', user: 'Alex' },
]

const mockTeam = [
    { name: 'Alex', avatarId: 'user-avatar-1', status: 'online' },
    { name: 'Jordan', avatarId: 'user-avatar-2', status: 'online' },
    { name: 'Casey', avatarId: 'user-avatar-3', status: 'offline' },
];

const ChatPanel = () => (
  <div className="flex flex-col h-full">
    <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
            {mockMessages.map((msg, index) => {
                 const avatar = PlaceHolderImages.find(p => p.id === msg.avatarId);
                 return (
                    <div key={index} className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={avatar?.imageUrl} alt={msg.user} data-ai-hint={avatar?.imageHint} />
                            <AvatarFallback>{msg.user.substring(0,2)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="flex items-baseline gap-2">
                                <span className="font-semibold text-sm">{msg.user}</span>
                                <span className="text-xs text-muted-foreground">{msg.time}</span>
                            </div>
                            <p className="text-sm text-slate-300">{msg.text.split(/(@\w+)/).map((part, i) => 
                                part.startsWith('@') ? <span key={i} className="text-primary bg-primary/10 px-1 rounded-sm">{part}</span> : part
                            )}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    </ScrollArea>
    <div className="p-4 border-t border-slate-800">
      <div className="relative">
        <Input placeholder="Type a message..." className="pr-10" />
        <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  </div>
);

const FilesPanel = () => (
    <div className="p-4 space-y-3">
        {mockFiles.map((file, index) => (
            <div key={index} className="flex items-center gap-3 p-2 rounded-md bg-slate-800">
                <File className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1">
                    <p className="text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{file.type} - {file.size}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                    <File className="h-4 w-4" />
                </Button>
            </div>
        ))}
    </div>
);

const HuddlePanel = () => (
    <div className="flex flex-col h-full items-center p-6">
        <h3 className="font-semibold text-center mb-4">Project Huddle</h3>
        <div className="p-4 bg-slate-800/50 rounded-xl w-full">
            <p className="text-xs text-muted-foreground text-center mb-4">In the call</p>
             <div className="grid grid-cols-3 gap-4">
                {mockTeam.map(member => {
                    if (member.status !== 'online') return null;
                    const avatar = PlaceHolderImages.find(p => p.id === member.avatarId);
                    return (
                         <div key={member.name} className="flex flex-col items-center gap-2">
                             <Avatar className="h-14 w-14">
                                <AvatarImage src={avatar?.imageUrl} alt={member.name} data-ai-hint={avatar?.imageHint} />
                                <AvatarFallback>{member.name.substring(0,2)}</AvatarFallback>
                            </Avatar>
                            <p className="text-xs font-medium">{member.name}</p>
                         </div>
                    )
                })}
             </div>
        </div>

         <div className="mt-auto w-full flex justify-center items-center gap-4 py-4">
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild><Button variant="outline" size="icon" className="h-12 w-12 rounded-full"><Mic className="h-6 w-6" /></Button></TooltipTrigger>
                    <TooltipContent><p>Mute</p></TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild><Button variant="outline" size="icon" className="h-12 w-12 rounded-full"><Video className="h-6 w-6" /></Button></TooltipTrigger>
                    <TooltipContent><p>Stop Camera</p></TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild><Button variant="outline" size="icon" className="h-12 w-12 rounded-full"><Share className="h-6 w-6" /></Button></TooltipTrigger>
                    <TooltipContent><p>Share Screen</p></TooltipContent>
                </Tooltip>
                 <Tooltip>
                    <TooltipTrigger asChild><Button variant="destructive" size="icon" className="h-12 w-12 rounded-full"><Phone className="h-6 w-6" /></Button></TooltipTrigger>
                    <TooltipContent><p>Leave Call</p></TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    </div>
);


export const CollaborationSidebar = () => {
  return (
    <div className="h-screen bg-slate-900 border-l border-slate-800 sticky top-0">
      <Tabs defaultValue="chat" className="flex flex-col h-full">
        <TabsList className="grid grid-cols-3 w-auto mx-4 mt-4 bg-slate-800">
          <TabsTrigger value="chat"><MessageSquare className="h-5 w-5" /></TabsTrigger>
          <TabsTrigger value="files"><File className="h-5 w-5" /></TabsTrigger>
          <TabsTrigger value="huddle"><Users className="h-5 w-5" /></TabsTrigger>
        </TabsList>
        <TabsContent value="chat" className="flex-1 mt-0">
            <ChatPanel />
        </TabsContent>
        <TabsContent value="files" className="mt-0">
            <FilesPanel />
        </TabsContent>
        <TabsContent value="huddle" className="flex-1 mt-0">
            <HuddlePanel />
        </TabsContent>
      </Tabs>
    </div>
  );
};
