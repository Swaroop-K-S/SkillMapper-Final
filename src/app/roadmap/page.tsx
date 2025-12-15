
'use client';

import { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { CareerRoadmap } from '@/components/career-roadmap';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import {
  productRoadmapData,
  startupRoadmapData,
  serviceRoadmapData,
  RoadmapStation,
  RoadmapBadge,
} from '@/lib/data';
import { CurriculumUpdateBanner } from '@/components/curriculum-update-banner';

type TargetType = 'product' | 'startup' | 'service';

// Mock function to check for tech updates
const checkTechUpdates = (): { update: boolean; newBadge?: RoadmapBadge } => {
  // In a real app, this would be an API call.
  // We simulate finding an update for 'React'.
  return {
    update: true,
    newBadge: { name: "React 19: Server Actions", icon: 'react' },
  };
};

export default function RoadmapPage() {
  const [target, setTarget] = useState<TargetType>('product');
  const [roadmap, setRoadmap] = useState<RoadmapStation[]>(productRoadmapData);
  const [showUpdate, setShowUpdate] = useState(false);

  const employabilityScore = 420;
  const maxScore = 1000;
  const scorePercentage = (employabilityScore / maxScore) * 100;

  useEffect(() => {
    // Simulate checking for updates when the component mounts
    const techUpdate = checkTechUpdates();
    if (techUpdate.update && techUpdate.newBadge) {
      // Use a timeout to make the banner appear after a short delay
      const timer = setTimeout(() => {
        setShowUpdate(true);
        // Inject the new module into the active semester
        setRoadmap(prevRoadmap => {
          const newRoadmap = [...prevRoadmap];
          const activeStationIndex = newRoadmap.findIndex(s => s.status === 'active');
          if (activeStationIndex !== -1) {
            const existingBadges = newRoadmap[activeStationIndex].badges || [];
            // Check if badge already exists to avoid duplicate keys
            const badgeExists = existingBadges.some(b => b.name === techUpdate.newBadge!.name);
            if (!badgeExists) {
              newRoadmap[activeStationIndex].badges = [...existingBadges, techUpdate.newBadge!];
            }
          }
          return newRoadmap;
        });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleTargetChange = (value: TargetType) => {
    setTarget(value);
    switch (value) {
      case 'product':
        setRoadmap(productRoadmapData);
        break;
      case 'startup':
        setRoadmap(startupRoadmapData);
        break;
      case 'service':
        setRoadmap(serviceRoadmapData);
        break;
      default:
        setRoadmap(productRoadmapData);
    }
    // Reset update banner on target change for this demo
    setShowUpdate(false);
  };

  const handleReviewChanges = () => {
    // Here you could scroll to the updated module or highlight it
    console.log("Reviewing changes...");
    const activeStationElement = document.getElementById('active-station');
    if (activeStationElement) {
      activeStationElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-6 pt-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/student">Dashboard</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Career Blueprint</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl font-bold tracking-tight font-headline">
              Career Blueprint
            </h1>
          </div>
        </div>
        <UserNav />
      </div>

      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg -mx-6 px-6 py-4 border-b">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="w-full md:w-auto">
            <Label htmlFor="target-company">Target Company Type</Label>
            <Select
              value={target}
              onValueChange={(value) => handleTargetChange(value as TargetType)}
            >
              <SelectTrigger id="target-company" className="mt-1">
                <SelectValue placeholder="Select your target..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="product">Product-Based (e.g., Google)</SelectItem>
                <SelectItem value="startup">Startup (e.g., YCombinator)</SelectItem>
                <SelectItem value="service">Service-Based (e.g., TCS)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full md:w-1/3">
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-sm text-muted-foreground">Employability Score</span>
              <span className="text-lg font-bold">
                {employabilityScore}/{maxScore}
              </span>
            </div>
            <Progress value={scorePercentage} />
            <p className="text-xs text-muted-foreground text-right mt-1">
              Junior Developer Level
            </p>
          </div>
        </div>
      </header>

      {showUpdate && (
        <CurriculumUpdateBanner
          onReview={handleReviewChanges}
          onDismiss={() => setShowUpdate(false)}
        />
      )}

      <div className="py-8">
        <CareerRoadmap roadmapData={roadmap} />
      </div>
    </div>
  );
}
