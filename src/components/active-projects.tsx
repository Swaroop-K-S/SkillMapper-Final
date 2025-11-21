
'use client';

import { projects, Project } from "@/lib/data";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Github, Globe, Zap } from "lucide-react";
import Link from "next/link";
import { Progress } from "./ui/progress";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { useContainerQuery } from "@/hooks/use-container-query";
import { useMemo, useRef } from "react";
import { cn } from "@/lib/utils";
import { CardHeader, CardTitle, CardContent, CardFooter } from "./ui/card";

interface ActiveProjectsProps {
  project: Project;
  isEditMode?: boolean;
}

const TaskList = ({ project, limit }: { project: Project, limit?: number }) => {
    const tasksToShow = limit ? project.nextTasks.slice(0, limit) : project.nextTasks;
    return (
        <div className="space-y-2">
            <h4 className="font-medium text-sm mb-2">Next Tasks</h4>
            {tasksToShow.map((task, index) => (
                <div key={index} className="flex items-center space-x-2">
                    <Checkbox id={`task-${index}`} checked={task.completed} />
                    <Label htmlFor={`task-${index}`} className="text-sm font-normal">
                        {task.title}
                    </Label>
                </div>
            ))}
        </div>
    );
};

export function ActiveProjects({ project, isEditMode }: ActiveProjectsProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { width } = useContainerQuery(containerRef, 100);
    
    // Define layout states based on container dimensions
    const isTall = useMemo(() => width > 0 && width < 250, [width]);
    const isMedium = useMemo(() => width >= 250 && width < 450, [width]);
    const isWide = useMemo(() => width >= 450, [width]);

    const renderContent = () => {
        if (isTall) {
            // TALL (Micro) View: Vertically stacked, icons only
            return (
                <>
                    <CardContent className="flex-1">
                        <TaskList project={project} />
                    </CardContent>
                    <CardFooter className="flex items-center justify-end gap-2">
                        <Button asChild variant="ghost" size="icon">
                            <Link href={project.githubUrl} target="_blank">
                                <Github className="h-4 w-4" />
                                <span className="sr-only">Repository</span>
                            </Link>
                        </Button>
                        <Button asChild variant="ghost" size="icon">
                            <Link href={project.liveUrl} target="_blank">
                                <Globe className="h-4 w-4" />
                                 <span className="sr-only">Live Demo</span>
                            </Link>
                        </Button>
                    </CardFooter>
                </>
            );
        }

        if (isMedium) {
            // MEDIUM (Default) View: Stacked, full buttons
            return (
                <>
                    <CardContent className="flex-1">
                         <div className="space-y-1 mt-2">
                            <Progress value={project.progress} className="h-2" />
                        </div>
                        <div className="mt-4">
                           <TaskList project={project} limit={3} />
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end items-center">
                        <div className="flex gap-2">
                            <Button asChild variant="outline" size="sm">
                                <Link href={project.githubUrl} target="_blank">
                                    <Github className="mr-2 h-4 w-4" />
                                    Repository
                                </Link>
                            </Button>
                            <Button asChild size="sm">
                                <Link href={project.liveUrl} target="_blank">
                                    <Globe className="mr-2 h-4 w-4" />
                                    Live Demo
                                </Link>
                            </Button>
                        </div>
                    </CardFooter>
                </>
            );
        }

        if (isWide) {
            // WIDE View: Two columns
            return (
                 <div className="flex h-full gap-6">
                    <CardContent className="w-1/2 flex flex-col">
                        <div className="flex-1">
                             <div className="space-y-1 mt-2">
                                <Progress value={project.progress} className="h-2" />
                                <p className="text-xs text-right text-muted-foreground">{project.progress}% complete</p>
                            </div>
                        </div>
                        <CardFooter className="p-0 pt-4 flex-grow-0 flex justify-end items-center">
                            <div className="flex gap-2">
                                <Button asChild variant="outline" size="sm">
                                    <Link href={project.githubUrl} target="_blank">
                                        <Github className="mr-2 h-4 w-4" />
                                        Repository
                                    </Link>
                                </Button>
                                <Button asChild size="sm">
                                    <Link href={project.liveUrl} target="_blank">
                                        <Globe className="mr-2 h-4 w-4" />
                                        Live Demo
                                    </Link>
                                </Button>
                            </div>
                        </CardFooter>
                    </CardContent>
                    <div className="w-1/2 border-l border-border pl-6 py-6">
                        <TaskList project={project} />
                    </div>
                </div>
            );
        }

        // Fallback for when width is 0 during initial render
        return null; 
    }

    return (
        <>
        <CardHeader className={cn("drag-handle", isEditMode && 'cursor-move')}>
            <CardTitle className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <span>{project.title}</span>
                </div>
                <Badge variant={project.status === 'Completed' ? 'default' : 'secondary'}>
                    {project.status}
                </Badge>
            </CardTitle>
        </CardHeader>
        <div ref={containerRef} className="flex-1 flex flex-col">
            {renderContent()}
        </div>
        </>
    )
}
