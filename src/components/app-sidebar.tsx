
'use client';

import { AppLogo } from '@/components/app-logo';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Briefcase,
  LayoutGrid,
  Shield,
  ListChecks,
  FolderKanban,
  BarChartBig,
  CheckSquare,
  Route,
  Star,
  User,
  Calendar,
  BookOpen,
  Map,
  Code2,
} from 'lucide-react';
import { ProblemOfTheDay } from './problem-of-the-day';
import { Sidebar, useSidebar } from './ui/sidebar';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { useDashboardUI } from '@/context/DashboardUIContext';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

const allMenuItems = [
    { href: '/student', label: 'Dashboard', icon: LayoutGrid, roles: ['student'] },
    { href: '/student/tasks', label: 'Tasks', icon: ListChecks, roles: ['student'] },
    { 
      href: '/student/projects', 
      label: 'Projects', 
      icon: FolderKanban, 
      roles: ['student'],
    },
    { href: '/studio', label: 'Dev Studio', icon: Code2, roles: ['student'], isNew: true },
    { href: '/courses', label: 'Learning Lab', icon: BookOpen, roles: ['student'], isNew: true },
    { href: '/roadmap', label: 'Career Blueprint', icon: Map, roles: ['student'] },
    { href: '/student/my-journey', label: 'My Journey', icon: Route, roles: ['student'] },
    { href: '/student/my-skills', label: 'My Skills', icon: Star, roles: ['student'] },
    { href: '/student/leaderboard', label: 'Leaderboard', icon: BarChartBig, roles: ['student'] },
    { href: '/student/weekly-tests', label: 'Weekly Tests', icon: CheckSquare, roles: ['student'] },
    { href: '/schedule', label: 'Schedule', icon: Calendar, roles: ['student'] },
    { href: '/student/profile', label: 'My Profile', icon: User, roles: ['student'] },
    { href: '/hr', label: 'HR Analytics', icon: Briefcase, roles: ['hr', 'admin'] },
    { href: '/admin', label: 'Admin Panel', icon: Shield, roles: ['admin'] },
];

function getRoleFromPath(path: string): 'student' | 'hr' | 'admin' {
    if (path.startsWith('/admin')) return 'admin';
    if (path.startsWith('/hr')) return 'hr';
    return 'student';
}

const NavItem = ({ href, label, icon: Icon, isActive, isNew, collapsed }: { href: string, label: string, icon: React.ElementType, isActive: boolean, isNew?: boolean, collapsed?: boolean }) => {
    
    const linkContent = (
      <div className={cn(
          'flex items-center p-2 rounded-lg group',
          isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white',
          collapsed && 'justify-center'
      )}>
          <Icon className="w-5 h-5 transition duration-75" />
          <span className={cn('ms-3 flex-1 whitespace-nowrap', collapsed && 'hidden')}>{label}</span>
          {isNew && !collapsed && <Badge variant="new">New</Badge>}
      </div>
    );
    
    if (collapsed) {
        return (
            <TooltipProvider>
                <Tooltip delayDuration={0}>
                    <TooltipTrigger asChild>
                        <Link href={href}>{linkContent}</Link>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                        <p>{label}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        )
    }

    return (
        <li>
            <Link href={href}>{linkContent}</Link>
        </li>
    );
}

export function AppSidebar({ collapsed = false }: { collapsed?: boolean }) {
  const pathname = usePathname();
  const userRole = getRoleFromPath(pathname);
  const { isMobile } = useSidebar();
  const { isEditing } = useDashboardUI();

  const menuItems = allMenuItems.filter(item => {
    if (userRole === 'admin') {
      return item.roles.includes('admin') || item.roles.includes('hr');
    }
    return item.roles.includes(userRole);
  });

  const sidebarContent = (
    <div className="flex flex-col h-full">
        <div className={cn('py-6', collapsed ? 'px-3' : 'px-6')}>
            <AppLogo className="text-2xl" appName={collapsed ? '' : undefined} />
        </div>
        <nav className="flex-1 px-3 pb-4 space-y-2">
            <ul className="space-y-2 font-medium">
                {menuItems.map((item) => (
                    <NavItem 
                        key={item.label}
                        href={item.href}
                        label={item.label}
                        icon={item.icon}
                        isActive={pathname.startsWith(item.href) && (item.href !== '/student' || pathname === '/student')}
                        isNew={item.isNew}
                        collapsed={collapsed}
                    />
                ))}
            </ul>
        </nav>
        {!collapsed && pathname !== '/schedule' && (
          <div className="p-4 mt-auto">
              <ProblemOfTheDay />
          </div>
        )}
      </div>
  );

  if (isMobile) {
    return <Sidebar>{sidebarContent}</Sidebar>;
  }
  
  if (pathname.startsWith('/studio')) {
      return (
        <aside className={cn(
            "relative z-40 h-screen bg-slate-950 border-r border-slate-800 flex-col transition-all duration-300 ease-in-out",
            collapsed ? "w-16" : "w-64"
        )}>
            {sidebarContent}
        </aside>
      )
  }

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-40 h-screen bg-slate-950 border-r border-slate-800 flex-col transition-transform duration-300 ease-in-out",
        isEditing ? "-translate-x-full" : "translate-x-0",
        collapsed ? "w-16" : "w-64"
        )}
    >
      {sidebarContent}
    </aside>
  );
}
