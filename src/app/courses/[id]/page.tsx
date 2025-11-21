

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
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Book, ExternalLink, PlayCircle, Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SyllabusAccordion } from '@/components/syllabus-accordion';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { CircularProgress } from '@/components/circular-progress';
import { courseData } from '@/lib/data';
import { notFound } from 'next/navigation';

const getCategoryBadgeClass = (category: string) => {
    switch (category) {
        case 'Development':
        case 'Design':
            return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
        case 'Management':
            return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
        case 'Communication':
            return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
        default:
            return 'bg-secondary text-secondary-foreground';
    }
}

export default function CourseDetailsPage({ params }: { params: { id: string } }) {
    const course = courseData.find(c => c.id === params.id);
    
    if (!course) {
        notFound();
    }

    const sourceLogo = PlaceHolderImages.find(p => p.id === course.source.logoId);

    return (
        <div className="flex-1 space-y-6 p-4 md:p-6 pt-6">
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
                                <BreadcrumbLink asChild>
                                 <Link href="/courses">Learning Lab</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                             <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Course Details</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
                <UserNav />
            </div>

            {/* Header */}
            <header className="space-y-4">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <Badge className={getCategoryBadgeClass(course.category)}>{course.category}</Badge>
                        <h1 className="text-4xl font-bold font-headline mt-2">{course.title}</h1>
                    </div>
                    <Button size="lg" className="h-12 px-8 text-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 border-none" asChild>
                        <Link href={`/courses/${course.id}/learn`}>
                            <PlayCircle className="mr-3 h-5 w-5" />
                            Resume Learning
                        </Link>
                    </Button>
                </div>
                 <div className="space-y-1">
                    <Progress value={course.progress} />
                    <p className="text-sm text-muted-foreground">{course.progress}% complete</p>
                </div>
            </header>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                     <Card>
                        <CardHeader>
                            <CardTitle>Curriculum</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <SyllabusAccordion syllabus={course.syllabus} />
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-4 space-y-6 sticky top-6 self-start">
                     <Card>
                        <CardHeader>
                            <CardTitle>Your Progress</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-6">
                            <CircularProgress value={course.progress} size={140} strokeWidth={12} />
                            <div className="w-full flex justify-between items-center text-sm p-3 bg-muted rounded-md">
                                <span className="flex items-center gap-2 text-muted-foreground"><Star className="h-4 w-4"/> XP Earned</span>
                                <span className="font-semibold">{course.stats.xpEarned} / {course.stats.xpTotal} XP</span>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Content Sourced From</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center text-center gap-4">
                            <div className="p-4 bg-muted rounded-full">
                                {sourceLogo ? (
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={sourceLogo.imageUrl} alt={course.source.name} data-ai-hint={sourceLogo.imageHint} />
                                        <AvatarFallback><Book className="h-6 w-6" /></AvatarFallback>
                                    </Avatar>
                                ) : (
                                    <Book className="h-12 w-12 text-muted-foreground" />
                                )}
                            </div>
                            <div>
                                <p className="font-semibold text-lg">{course.source.name}</p>
                                <Badge className="mt-1 bg-green-600/10 text-green-400 border-green-500/20">100% Free</Badge>
                            </div>
                            <div className='text-xs text-muted-foreground text-center space-y-1'>
                                <p>Curated by the SkillMapper Community</p>
                                <p>Updated: 2 days ago</p>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button asChild variant="outline" className="w-full">
                                <a href="#" target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="mr-2 h-4 w-4" />
                                    Visit Original Source
                                </a>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
