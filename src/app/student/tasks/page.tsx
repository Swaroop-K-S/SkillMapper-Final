
'use client'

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
import { tasks, Task } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, Clock, Code, FileQuestion, MessageSquare, Zap } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CodeDialog } from '@/components/code-dialog';
import { McqDialog } from '@/components/mcq-dialog';


const getTaskIcon = (type: string) => {
    switch(type) {
      case 'coding':
        return <Code className="h-4 w-4" />;
      case 'mcq':
        return <FileQuestion className="h-4 w-4" />;
      case 'soft-skill':
        return <MessageSquare className="h-4 w-4" />;
      default:
        return <Zap className="h-4 w-4 text-gray-500" />;
    }
  }

const getTaskAction = (task: Task) => {
    switch (task.type) {
      case 'coding':
        return (
          <CodeDialog task={task}>
            <Button className="w-full">
              Start Coding
            </Button>
          </CodeDialog>
        )
      case 'mcq':
        return (
            <McqDialog task={task}>
                <Button className="w-full">Start Quiz</Button>
            </McqDialog>
        );
      case 'soft-skill':
        return (
            <McqDialog task={task}>
             <Button className="w-full">Start Activity</Button>
            </McqDialog>
        );
      default:
        return <Button className="w-full">Start Task</Button>;
    }
};

const TaskCard = ({ task }: { task: Task }) => (
    <Card className={cn("flex flex-col", task.completed && "bg-muted/50")}>
        <CardHeader>
            <CardTitle className="flex justify-between items-start">
                <span className={cn(task.completed && 'line-through text-muted-foreground')}>{task.title}</span>
                <Badge variant="outline" className={cn('capitalize text-xs', {
                    'border-yellow-500/50 text-yellow-600': task.difficulty === 'hard',
                    'border-blue-500/50 text-blue-600': task.difficulty === 'medium',
                    'border-green-500/50 text-green-600': task.difficulty === 'easy'
                })}>{task.difficulty}</Badge>
            </CardTitle>
            <CardDescription>{task.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 space-y-4">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                    {getTaskIcon(task.type)}
                    <span className="capitalize">{task.type.replace('-', ' ')}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{task.estMinutes} mins</span>
                </div>
                 <div className="flex items-center gap-1">
                    <Zap className="h-4 w-4" />
                    <span>{task.points} XP</span>
                </div>
            </div>
        </CardContent>
        <CardFooter>
            {task.completed ? (
                <Button variant="outline" disabled className="w-full">
                    <Check className="mr-2 h-4 w-4"/>
                    Completed
                </Button>
            ) : (
                getTaskAction(task)
            )}
        </CardFooter>
    </Card>
)

export default function TasksPage() {
  const todoTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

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
                <BreadcrumbPage>Tasks</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl font-bold tracking-tight font-headline">
              Tasks
            </h1>
          </div>
        </div>
        <UserNav />
      </div>
      <Tabs defaultValue="todo">
        <TabsList>
            <TabsTrigger value="todo">To Do</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="todo" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {todoTasks.map(task => <TaskCard key={task.id} task={task} />)}
        </TabsContent>
        <TabsContent value="completed" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedTasks.map(task => <TaskCard key={task.id} task={task} />)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
