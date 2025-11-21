
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Building, Crosshair, Layout as GridLayoutIcon, RefreshCw, Layout, ListChecks, Trophy, Route, GitBranch, BarChart, Shield, Radar, TrendingUp, Calendar, Activity, Battery, Briefcase, Bot, Wand2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import confetti from 'canvas-confetti';

// Import widget components
import { ActiveProjects } from '@/components/active-projects';
import { TodaysTasks } from '@/components/todays-tasks';
import { LeaderboardWidget } from '@/components/leaderboard-widget';
import { JourneyTimeline } from '@/components/journey-timeline';
import { JobReadinessWidget } from '@/components/job-readiness-widget';
import { ReadinessGrowthChart } from '@/components/charts/readiness-growth-chart';
import { ContributionHeatmap } from '@/components/contribution-heatmap';
import { SkillsetMatrix } from '@/components/skillset-matrix';
import { DreamCompanyWidget } from '@/components/dream-company-widget';
import { MarketPulseWidget } from '@/components/market-pulse-widget';
import { CertificationVault } from '@/components/certification-vault';
import { UpcomingScheduleWidget } from '@/components/upcoming-schedule-widget';
import { ActivityStreakChart } from '@/components/charts/activity-streak-chart';
import { SkillsRadarChart } from '@/components/charts/skills-radar-chart';
import { BrainBatteryWidget } from '@/components/brain-battery-widget';

import {
  DashboardGrid,
  defaultLayouts,
  type LayoutPreset,
} from '@/components/dashboard/grid';

import {
  WidgetDrawer,
} from '@/components/widget-drawer';

import { projects, studentData, journeyTimelineData, weeklyTestReportData, readinessGrowthData, activityStreakData } from '@/lib/data';
import { Layout as GridLayout } from 'react-grid-layout';
import { useDashboardUI } from '@/context/DashboardUIContext';
import { cn } from '@/lib/utils';

const radarChartData = studentData.skillScores.slice(0, 6).map(skill => ({
    subject: skill.name,
    A: skill.current,
    B: skill.required,
    fullMark: 100,
}));

export type WidgetConfig = {
  component: React.ReactNode;
  name: string;
  icon: React.ElementType;
  previewType: 'chart' | 'list' | 'stat' | 'map' | 'matrix' | 'special';
};

const allWidgets: Record<string, WidgetConfig> = {
  'active-projects': {
    component: <ActiveProjects project={projects[0]} />,
    name: 'Active Projects',
    icon: GitBranch,
    previewType: 'list',
  },
  'todays-tasks': {
    component: <TodaysTasks />,
    name: 'Todays Tasks',
    icon: ListChecks,
    previewType: 'list',
  },
  leaderboard: {
    component: <LeaderboardWidget />,
    name: 'Leaderboard',
    icon: Trophy,
    previewType: 'list',
  },
  'journey-timeline': {
    component: <JourneyTimeline data={journeyTimelineData} />,
    name: 'Journey Timeline',
    icon: Route,
    previewType: 'list',
  },
  'job-readiness': {
    component: <JobReadinessWidget data={weeklyTestReportData} />,
    name: 'Job Readiness',
    icon: Shield,
    previewType: 'stat',
  },
  'skill-gap-analysis': {
    component: <SkillsRadarChart data={radarChartData} />,
    name: 'Skill Gap Analysis',
    icon: Radar,
    previewType: 'chart',
  },
  'monthly-growth': {
    component: <ReadinessGrowthChart data={readinessGrowthData} showBenchmark />,
    name: 'Monthly Growth',
    icon: TrendingUp,
    previewType: 'chart',
  },
   'contribution-heatmap': {
    component: <ContributionHeatmap data={studentData.contributionData} />,
    name: 'Contribution Heatmap',
    icon: BarChart,
    previewType: 'map',
  },
  'skillset-matrix': {
    component: <SkillsetMatrix skills={studentData.skillScores} />,
    name: 'Skillset Matrix',
    icon: BarChart,
    previewType: 'matrix',
  },
  'dream-company': {
    component: <DreamCompanyWidget />,
    name: 'Dream Companies',
    icon: Briefcase,
    previewType: 'stat',
  },
  'market-pulse': {
    component: <MarketPulseWidget />,
    name: 'Market Pulse',
    icon: TrendingUp,
    previewType: 'special',
  },
  'certification-vault': {
    component: <CertificationVault />,
    name: 'Certification Vault',
    icon: Shield,
    previewType: 'list',
  },
  'upcoming-schedule': {
    component: <UpcomingScheduleWidget />,
    name: 'Upcoming Schedule',
    icon: Calendar,
    previewType: 'list',
  },
    'activity-streak': {
    component: <ActivityStreakChart data={activityStreakData} />,
    name: 'Activity Streak',
    icon: Activity,
    previewType: 'map',
  },
  'brain-battery': {
    component: <BrainBatteryWidget currentLevel={35} />,
    name: 'Brain Battery',
    icon: Battery,
    previewType: 'special',
  },
};


export default function DashboardPage() {
  const { isEditing, setEditMode } = useDashboardUI();
  const [isCompetitive, setIsCompetitive] = useState(false);
  const [layoutPreset, setLayoutPreset] = useState<LayoutPreset>('learning');
  const [layouts, setLayouts] = useState<Record<string, GridLayout[]>>(defaultLayouts.lg);
  const [isDraggingWidget, setIsDraggingWidget] = useState(false);

  const handleDragEnd = useCallback(() => {
    setIsDraggingWidget(false);
  }, []);

  useEffect(() => {
    const competitiveMode = localStorage.getItem('competitiveMode');
    if (competitiveMode) {
      setIsCompetitive(JSON.parse(competitiveMode));
    }
     try {
      const storedLayouts = localStorage.getItem('dashboard-layouts');
      if (storedLayouts) {
        setLayouts(JSON.parse(storedLayouts));
      } else {
        setLayouts(defaultLayouts.lg);
      }
    } catch (error) {
      console.error("Failed to parse layouts from localStorage", error);
      setLayouts(defaultLayouts.lg);
    }
    
    window.addEventListener('dragend', handleDragEnd, true);
    window.addEventListener('mouseup', handleDragEnd, true);
    return () => {
        window.removeEventListener('dragend', handleDragEnd, true);
        window.removeEventListener('mouseup', handleDragEnd, true);
    };
  }, [handleDragEnd]);

  const currentLayout = layouts[layoutPreset] || defaultLayouts.lg[layoutPreset];

  const setCurrentLayout = (newLayout: GridLayout[]) => {
    setLayouts(prev => ({ ...prev, [layoutPreset]: newLayout }));
  }

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#a89cf6', '#7d55c7', '#ffffff']
    });
  };

 const idealLayout: Omit<GridLayout, 'y' | 'isBounded' | 'isDraggable' | 'isResizable' | 'moved' | 'static'>[] = [
    // Row 1: Status (Where am I?)
    { i: 'job-readiness', x: 0, w: 3, h: 5 },
    { i: 'dream-company', x: 3, w: 3, h: 5 },
    { i: 'activity-streak', x: 6, w: 3, h: 5 },
    { i: 'monthly-growth', x: 9, w: 3, h: 5 },
    // Row 2: Action (What to do?)
    { i: 'todays-tasks', x: 0, w: 4, h: 9 },
    { i: 'active-projects', x: 4, w: 8, h: 9 },
    // Row 3: Improvement (Analysis)
    { i: 'skill-gap-analysis', x: 0, w: 6, h: 10 },
    { i: 'market-pulse', x: 6, w: 3, h: 5 },
    { i: 'contribution-heatmap', x: 9, w: 3, h: 5 },
    { i: 'leaderboard', x: 6, w: 6, h: 5 },
 ];

  const handleSmartArrange = () => {
    const currentWidgetsOnScreen = new Set(currentLayout.map(item => item.i));
    const idealLayoutMap = new Map(idealLayout.map(item => [item.i, item]));
    const newLayout: GridLayout[] = [];
    const unmappedWidgets: GridLayout[] = [];

    // Place widgets that are in the ideal layout
    currentLayout.forEach(item => {
        if (idealLayoutMap.has(item.i)) {
            const idealItem = idealLayoutMap.get(item.i)!;
            newLayout.push({ ...item, ...idealItem });
        } else {
            unmappedWidgets.push(item);
        }
    });

    // Find the max Y position to place unmapped widgets at the bottom
    let maxY = 0;
    newLayout.forEach(item => {
        maxY = Math.max(maxY, item.y + item.h);
    });

    // Add unmapped widgets to the bottom
    unmappedWidgets.forEach(item => {
        newLayout.push({ ...item, y: maxY });
        maxY += item.h;
    });

    setCurrentLayout(newLayout);
    triggerConfetti();
  };

  return (
    <TooltipProvider>
    <div className={cn(
        "p-4 md:p-6 space-y-6",
        isEditing ? "pb-96" : "pb-8"
      )}>
      <header className="flex items-center justify-between mb-8">
        <div className="space-y-2">
           <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/student">Dashboard</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
             <h1 className="text-3xl font-bold tracking-tight text-white font-headline">
              {isCompetitive ? "The Arena" : "Dashboard"}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <UserNav
                isCompetitive={isCompetitive}
                setIsCompetitive={setIsCompetitive}
             />
             {isEditing && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      Presets
                      <GridLayoutIcon className="ml-2 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Load Layout</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={() => setLayoutPreset('learning')}>
                      <Layout className="mr-2 h-4 w-4" />
                      Learning Mode
                    </DropdownMenuItem>
                     <DropdownMenuItem onSelect={() => setLayoutPreset('building')}>
                      <Building className="mr-2 h-4 w-4" />
                      Building Mode
                    </DropdownMenuItem>
                     <DropdownMenuItem onSelect={() => setLayoutPreset('hunting')}>
                      <Crosshair className="mr-2 h-4 w-4" />
                      Job Hunting Mode
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
             )}
             <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        size="sm"
                        onClick={handleSmartArrange}
                        className="bg-indigo-600 text-white hover:bg-indigo-500"
                        >
                        <Wand2 className="mr-2 h-4 w-4" />
                        Smart Arrange
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Auto-arrange items into a priority layout.</p>
                </TooltipContent>
            </Tooltip>
             <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                            localStorage.removeItem('dashboard-layouts');
                            window.location.reload();
                        }}
                        >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Reset
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Reset all layouts to default.</p>
                </TooltipContent>
            </Tooltip>
             <Button variant="outline" size="sm" onClick={() => setEditMode(!isEditing)}>
                <GridLayoutIcon className="mr-2 h-4 w-4" />
                {isEditing ? "Done" : "Customize"}
            </Button>
        </div>
      </header>
      
      <DashboardGrid
          isEditing={isEditing}
          layoutPreset={layoutPreset}
          allWidgets={allWidgets}
          currentLayout={currentLayout}
          setCurrentLayout={setCurrentLayout}
          onDropComplete={handleDragEnd}
      />

      <WidgetDrawer 
        isOpen={isEditing} 
        allWidgets={allWidgets}
        currentLayout={currentLayout}
        onDragStart={() => setIsDraggingWidget(true)}
      />
    </div>
    </TooltipProvider>
  );
}

    