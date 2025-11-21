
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
import { Clock, HelpCircle, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const tests = [
  {
    title: 'Data Structures & Algorithms',
    status: 'Completed',
    score: 85,
    questions: 20,
    duration: 60
  },
  {
    title: 'System Design Fundamentals',
    status: 'Ready to Start',
    questions: 15,
    duration: 45
  },
  {
    title: 'React Hooks In-depth',
    status: 'Locked',
    unlocksIn: '3 days'
  }
]

export default function WeeklyTestsPage() {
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
                <BreadcrumbPage>Weekly Tests</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl font-bold tracking-tight font-headline">
              Weekly Tests
            </h1>
          </div>
        </div>
        <UserNav />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tests.map(test => (
            <Card key={test.title} className="flex flex-col">
                <CardHeader>
                    <CardTitle>{test.title}</CardTitle>
                    {test.status === 'Completed' && test.score && (
                        <CardDescription className="flex items-center gap-2">
                            <Badge variant="default">Score: {test.score}%</Badge>
                        </CardDescription>
                    )}
                     {test.status === 'Locked' && (
                        <CardDescription>Unlocks in {test.unlocksIn}</CardDescription>
                    )}
                </CardHeader>
                <CardContent className="flex-1">
                  {test.status !== 'Locked' && (
                     <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                            <HelpCircle className="h-4 w-4" />
                            <span>{test.questions} questions</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            <span>{test.duration} minutes</span>
                        </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                    <Button className="w-full" disabled={test.status !== 'Ready to Start'}>
                        {test.status === 'Completed' ? 'Review Answers' : test.status === 'Ready to Start' ? 'Start Test' : 'Locked'}
                    </Button>
                </CardFooter>
            </Card>
        ))}
      </div>
    </div>
  );
}
