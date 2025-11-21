
'use client';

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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { weeklyProgressData, multiWeekProgressData } from '@/lib/data';
import { WeeklyProgressChart } from '@/components/charts/weekly-progress-chart';
import { useEffect, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ScrollArea } from '@/components/ui/scroll-area';
import { journeyTimelineData } from '@/lib/data';
import { JourneyTimeline } from '@/components/journey-timeline';


export default function MyJourneyPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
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
                <BreadcrumbPage>My Journey</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl font-bold tracking-tight font-headline">
              My Journey
            </h1>
          </div>
        </div>
        <UserNav />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Progress</CardTitle>
        </CardHeader>
        <CardContent className="p-4 relative">
          {isClient && (
            <Carousel
                opts={{
                    align: "start",
                }}
                className="w-full"
            >
              <CarouselContent>
                {multiWeekProgressData.map((weekData, index) => (
                  <CarouselItem key={index}>
                    <div className="p-1">
                      <h3 className="text-lg font-semibold mb-2">{weekData.title}</h3>
                      <WeeklyProgressChart data={weekData.data} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="absolute -left-2 top-1/2 -translate-y-1/2" />
              <CarouselNext className="absolute -right-2 top-1/2 -translate-y-1/2" />
            </Carousel>
          )}
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
            <CardTitle>Timeline</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-96">
            <JourneyTimeline data={journeyTimelineData} />
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
