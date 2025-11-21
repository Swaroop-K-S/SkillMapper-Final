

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
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { projects, Project } from '@/lib/data';
import { cn } from '@/lib/utils';
import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Pin } from 'lucide-react';

const stages = ['Plan', 'Code', 'Test', 'Deploy'];

const ProjectTracker = ({ currentStage, status }: { currentStage: Project['stage'], status: Project['status'] }) => {
  const activeIndex = stages.indexOf(currentStage);

  return (
    <div className="flex w-full items-center gap-1.5" role="progressbar">
      {stages.map((stage, index) => {
        const isCompleted = status === 'Completed' || (status !== 'Not Started' && index < activeIndex);
        const isActive = status !== 'Not Started' && status !== 'Completed' && index === activeIndex;
        const isPending = !isCompleted && !isActive;

        return (
            <div
                key={stage}
                className={cn(
                    'h-2.5 flex-1 rounded-sm transition-all',
                    isCompleted && 'bg-green-500',
                    isActive && 'bg-orange-500 animate-pulse',
                    isPending && 'bg-muted border border-dashed'
                )}
                title={stage}
            />
        );
      })}
    </div>
  );
};

const ProjectCard = ({ project, isPinned, onPin }: { project: Project, isPinned: boolean, onPin: (id: string) => void }) => (
    <Card key={project.id} className="flex flex-col">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle>{project.title}</CardTitle>
            {project.status !== 'Not Started' && (
              <Button variant="ghost" size="icon" onClick={() => onPin(project.id)} title={isPinned ? "Unpin from dashboard" : "Pin to dashboard"}>
                  <Pin className={cn("h-5 w-5", isPinned ? "fill-primary text-primary" : "text-muted-foreground")} />
              </Button>
            )}
          </div>
          <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-medium">
              <span>{project.status}</span>
              <span className='capitalize text-muted-foreground'>{project.status === 'In Progress' ? project.stage : ''}</span>
            </div>
            {project.status !== 'Not Started' && <ProjectTracker currentStage={project.stage} status={project.status} />}
          </div>
        </CardContent>
        <CardFooter>
            {project.status === 'In Progress' ? (
                <Button asChild className="w-full">
                    <Link href={`/projects/${project.id}`}>Continue Project</Link>
                </Button>
            ) : project.status === 'Completed' ? (
                <Button asChild variant="outline" className="w-full">
                    <Link href={`/projects/${project.id}`}>View Project</Link>
                </Button>
            ) : (
                 <Button asChild className="w-full">
                    <Link href={`/projects/${project.id}`}>Start Project</Link>
                </Button>
            )}
        </CardFooter>
      </Card>
)

export default function ProjectsPage() {
    const [pinnedProjectId, setPinnedProjectId] = useState<string | null>(null);

    useEffect(() => {
        setPinnedProjectId(localStorage.getItem('pinnedProjectId'));
    }, []);

    const handlePinProject = (id: string) => {
        const newPinnedId = id === pinnedProjectId ? null : id;
        if (newPinnedId) {
            localStorage.setItem('pinnedProjectId', newPinnedId);
        } else {
            localStorage.removeItem('pinnedProjectId');
        }
        setPinnedProjectId(newPinnedId);
    };

    const ongoingProjects = projects.filter(p => p.status === 'In Progress');
    const completedProjects = projects.filter(p => p.status === 'Completed');
    const exploreProjects = projects.filter(p => p.status === 'Not Started');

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
                <BreadcrumbPage>Projects</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl font-bold tracking-tight font-headline">
              Projects
            </h1>
          </div>
        </div>
        <UserNav />
      </div>
       <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Projects</TabsTrigger>
          <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
           <TabsTrigger value="explore">Explore</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} isPinned={project.id === pinnedProjectId} onPin={handlePinProject} />
                ))}
            </div>
        </TabsContent>
        <TabsContent value="ongoing">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ongoingProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} isPinned={project.id === pinnedProjectId} onPin={handlePinProject} />
                ))}
            </div>
        </TabsContent>
        <TabsContent value="completed">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} isPinned={project.id === pinnedProjectId} onPin={handlePinProject} />
                ))}
            </div>
        </TabsContent>
        <TabsContent value="explore">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {exploreProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} isPinned={project.id === pinnedProjectId} onPin={handlePinProject} />
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
