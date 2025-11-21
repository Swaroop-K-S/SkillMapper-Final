

'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuSubContent,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { studentData, notifications } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { LogOut, Settings, User, Monitor, Moon, Sun, Bell, Code2, Trophy, Briefcase, FileDown } from 'lucide-react';
import { useTheme } from 'next-themes';
import jsPDF from 'jspdf';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';
import { CodeSandbox } from './code-sandbox';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';


interface UserNavProps {
    isCompetitive?: boolean;
    setIsCompetitive?: (value: boolean) => void;
}

export function UserNav({ isCompetitive, setIsCompetitive }: UserNavProps) {
  const userAvatar = PlaceHolderImages.find(p => p.id === "user-avatar-1");
  const { setTheme } = useTheme();
  const { toast } = useToast();
  const router = useRouter();
  const [isOpenToWork, setIsOpenToWork] = useState(false);

  const handleExportResume = () => {
    toast({
      title: "Generating PDF...",
      description: "Your resume is being exported.",
    });
    // In a real app, you would generate the PDF here.
    const doc = new jsPDF();
    doc.text("Skills Report", 20, 10);
    doc.text(`Name: ${studentData.name}`, 20, 20);
    doc.text(`Readiness Score: ${studentData.readinessScore}%`, 20, 30);
    
    let y = 40;
    doc.text("Skills:", 20, y);
    y += 10;
    studentData.skillScores.forEach(skill => {
      doc.text(`${skill.name}: ${skill.current}`, 30, y);
      y+= 10;
    })
    
    doc.save("resume.pdf");
  };

  const handleLogout = () => {
    router.push('/login');
  };
  
  const handleCompetitiveChange = (checked: boolean) => {
    if (setIsCompetitive) {
        setIsCompetitive(checked);
        localStorage.setItem('competitiveMode', JSON.stringify(checked));
    }
  }
  
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex items-center gap-2">
       <CodeSandbox />
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 p-0">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0" align="end">
            <div className="p-4">
              <h4 className="font-medium text-sm">Notifications</h4>
            </div>
            <Separator />
            <div className="p-2 space-y-2 max-h-96 overflow-y-auto">
              {notifications.map((notification) => (
                <div key={notification.id} className="grid grid-cols-[25px_1fr] items-start p-2 rounded-md hover:bg-accent">
                    <div className="mt-1">
                      {!notification.read && <div className="h-2 w-2 rounded-full bg-primary" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{notification.title}</p>
                      <p className="text-sm text-muted-foreground">{notification.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notification.createdAt}</p>
                    </div>
                </div>
              ))}
            </div>
             <Separator />
            <div className="p-2">
                <Button variant="link" size="sm" className="w-full">Mark all as read</Button>
            </div>
        </PopoverContent>
      </Popover>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full transition-all duration-300 hover:ring-2 hover:ring-ring hover:ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-background">
            <Avatar className={cn("h-8 w-8", isOpenToWork && "ring-2 ring-offset-2 ring-offset-background ring-emerald-500")}>
              <AvatarImage src={userAvatar?.imageUrl} alt={studentData.name} data-ai-hint={userAvatar?.imageHint} />
              <AvatarFallback>{studentData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <Link href="/student/profile">
                <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{studentData.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                    {studentData.email}
                </p>
                </div>
            </Link>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
                <Link href="/student/profile" className="flex items-center w-full">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                </Link>
            </DropdownMenuItem>
             <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <div className="flex items-center justify-between w-full">
                    <Label htmlFor="competitive-mode" className="flex items-center gap-2 font-normal cursor-pointer">
                         <Trophy className="h-4 w-4" />
                        Competitive Mode
                    </Label>
                    <Switch
                        id="competitive-mode"
                        checked={isCompetitive}
                        onCheckedChange={handleCompetitiveChange}
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => console.log("Open Settings Modal")}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportResume}>
              <FileDown className="mr-2 h-4 w-4 text-emerald-400" />
              <span className="text-emerald-400">Export Resume</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
           <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <div className="flex items-center justify-between w-full">
                    <Label htmlFor="open-to-work" className="flex items-center gap-2 font-normal cursor-pointer">
                         <Briefcase className="h-4 w-4 text-emerald-500" />
                        Open to Work
                    </Label>
                    <Switch
                        id="open-to-work"
                        checked={isOpenToWork}
                        onCheckedChange={setIsOpenToWork}
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            </DropdownMenuItem>
          <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Sun className="mr-2 h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute mr-2 h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span>Toggle theme</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    <Sun className="mr-2 h-4 w-4" />
                    <span>Light</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    <Moon className="mr-2 h-4 w-4" />
                    <span>Dark</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("system")}>
                    <Monitor className="mr-2 h-4 w-4" />
                    <span>System</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4 text-red-400" />
              <span className="text-red-400">Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
