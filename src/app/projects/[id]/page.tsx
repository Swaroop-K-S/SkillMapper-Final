
'use client';

import { notFound, useParams } from 'next/navigation';
import { projects, Project, projectActivityData } from '@/lib/data';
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
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { User, Users, Plus, ShieldAlert } from 'lucide-react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { CollaborationSidebar } from '@/components/collaboration-sidebar';
import { ProjectActivityFeed } from '@/components/project-activity-feed';
import { InviteMemberModal } from '@/components/invite-member-modal';

const mockTeam = [
    { name: 'Alex', role: 'Frontend Lead', avatarId: 'user-avatar-1', status: 'online', currentTask: 'Implementing payment gateway', isBlocked: false },
    { name: 'Jordan', role: 'Backend Dev', avatarId: 'user-avatar-2', status: 'online', currentTask: 'Refactoring user authentication', isBlocked: true },
    { name: 'Casey', role: 'UI/UX Designer', avatarId: 'user-avatar-3', status: 'offline', currentTask: 'Designing checkout flow', isBlocked: false },
];

const ProjectHeader = ({ project }: { project: Project }) => {
  const isTeamProject = project.techStack.includes('react'); // Mock logic for team project

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-4">
        <h1 className="text-4xl font-bold font-headline">{project.title}</h1>
        <Badge
          className={cn(
            project.status === 'In Progress' &&
              'bg-blue-500/10 text-blue-400 border-blue-500/20',
            project.status === 'Completed' &&
              'bg-green-500/10 text-green-400 border-green-500/20'
          )}
        >
          {project.status}
        </Badge>
        <Badge
          variant="outline"
          className={cn(
            'flex items-center gap-2',
            isTeamProject
              ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
              : 'bg-muted'
          )}
        >
          {isTeamProject ? <Users className="h-4 w-4" /> : <User className="h-4 w-4" />}
          {isTeamProject ? 'Team Project' : 'Solo Project'}
        </Badge>
      </div>
       <p className="text-muted-foreground max-w-2xl">{project.description}</p>
    </div>
  );
};

const TeamRoster = () => {
    return (
        <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4 font-headline">The Squad</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockTeam.map(member => {
                    const avatar = PlaceHolderImages.find(p => p.id === member.avatarId);
                    return (
                         <Card key={member.name} className="bg-slate-900 border-slate-800">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-4">
                                     <div className="relative">
                                        <Avatar className="h-12 w-12">
                                            <AvatarImage src={avatar?.imageUrl} alt={member.name} data-ai-hint={avatar?.imageHint} />
                                            <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                                        </Avatar>
                                        <span className={cn(
                                            "absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-slate-900",
                                            member.status === 'online' ? 'bg-green-500' : 'bg-slate-600'
                                        )} />
                                     </div>
                                     <div>
                                        <p className="font-semibold">{member.name}</p>
                                        <p className="text-xs text-muted-foreground">{member.role}</p>
                                     </div>
                                </div>
                                <div className="mt-4 text-sm space-y-2 text-slate-300 h-16">
                                    <p className="text-xs text-muted-foreground">Working on:</p>
                                    <p>{member.currentTask}</p>
                                </div>
                                {member.isBlocked && (
                                    <div className="mt-2 flex items-center gap-2 text-xs p-2 rounded-md bg-destructive/10 text-red-400 border border-destructive/20">
                                        <ShieldAlert className="h-4 w-4" />
                                        <span>Blocked: API Keys Missing</span>
                                    </div>
                                )}
                            </CardContent>
                         </Card>
                    )
                })}
                 <InviteMemberModal />
            </div>
        </div>
    )
}


export default function ProjectDetailsPage() {
  const params = useParams();
  const project = projects.find((p) => p.id === params.id);
  const isTeamProject = project?.techStack.includes('react'); // Mock logic

  if (!project) {
    notFound();
  }

  return (
    <TooltipProvider>
      <div className="grid grid-cols-12">
        <div className="col-span-12 lg:col-span-8 xl:col-span-9">
            <div className="flex-1 space-y-8 p-4 md:p-6 pt-6">
                <div className="flex items-center justify-between">
                    <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link href="/student">Dashboard</Link>
                        </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link href="/student/projects">Projects</Link>
                        </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                        <BreadcrumbPage>Project Details</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                    </Breadcrumb>
                    <UserNav />
                </div>

                <ProjectHeader project={project} />

                {isTeamProject && <TeamRoster />}

                <ProjectActivityFeed data={projectActivityData} />

                {/* Other project details can go here */}
            </div>
        </div>
         <div className="col-span-12 lg:col-span-4 xl:col-span-3">
            <CollaborationSidebar />
         </div>
      </div>
    </TooltipProvider>
  );
}
