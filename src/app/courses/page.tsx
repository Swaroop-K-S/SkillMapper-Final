
'use client';

import { useState } from 'react';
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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Award, Clock, Filter, Play, Search } from 'lucide-react';
import Image from 'next/image';
import { CircularProgress } from '@/components/circular-progress';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { courseData, Course } from '@/lib/data';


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


const CourseCard = ({ course }: { course: Course }) => {
    const thumbnail = PlaceHolderImages.find(p => p.id === course.thumbnailId);
    const isCompleted = course.progress === 100;

    return (
        <div className={cn(
            "bg-card rounded-lg overflow-hidden border border-border group transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10",
            isCompleted && "border-yellow-500/50"
        )}>
            <div className="relative">
                <Image 
                    src={thumbnail?.imageUrl || ''} 
                    alt={course.title}
                    width={600}
                    height={400}
                    data-ai-hint={thumbnail?.imageHint}
                    className="h-40 w-full object-cover"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
                 {isCompleted && <div className="absolute inset-0 bg-yellow-500/10"></div>}
                 <div className="absolute top-2 right-2 flex gap-2">
                    <Badge variant="secondary" className="text-xs bg-black/50 text-white backdrop-blur-sm">{course.level}</Badge>
                    <Badge variant="secondary" className="text-xs bg-black/50 text-white backdrop-blur-sm flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {course.duration} Hours
                    </Badge>
                </div>
            </div>
            <div className="p-4">
                <Badge variant="outline" className={cn('px-3 py-1 text-sm font-normal rounded-full', getCategoryBadgeClass(course.category))}>
                    {course.category}
                </Badge>
                <h3 className="font-semibold text-lg mt-2">{course.title}</h3>
            </div>
            <div className="p-4 pt-0">
                {isCompleted ? (
                     <Button variant="outline" className="w-full h-9 text-sm font-medium border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 hover:text-yellow-300">
                        <Award className="mr-2 h-4 w-4" />
                        Completed
                    </Button>
                ) : course.progress > 0 ? (
                    <Button asChild className="w-full h-9 text-sm font-medium">
                        <Link href={`/courses/${course.id}`}>Continue</Link>
                    </Button>
                ) : (
                    <Button asChild variant="secondary" className="w-full h-9 text-sm font-medium">
                        <Link href={`/courses/${course.id}`}>Start Course</Link>
                    </Button>
                )}
            </div>
             {course.progress > 0 && !isCompleted ? (
                 <div className="w-full h-1 bg-muted">
                    <div 
                        className="h-1 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" 
                        style={{ width: `${course.progress}%`}}
                    />
                </div>
            ) : (
                 <div className="w-full h-1 bg-muted"></div>
            )}
        </div>
    );
}

const filterCategories = ['All', 'Development', 'Design', 'Management', 'Communication'];

export default function CoursesPage() {
    const [activeFilter, setActiveFilter] = useState('All');
    const heroCourse = courseData.find(c => c.progress > 0 && c.progress < 100) || courseData.find(c => c.id === 'course-1');
    const heroImage = PlaceHolderImages.find(p => p.id === heroCourse?.thumbnailId);

    const filteredCourses = courseData.filter(course => {
        if (activeFilter === 'All') return true;
        return course.category === activeFilter;
    });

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
                <BreadcrumbPage>Learning Lab</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl font-bold tracking-tight font-headline">
              Learning Lab
            </h1>
          </div>
        </div>
        <UserNav />
      </div>

       {/* Hero Section */}
      {heroCourse && (
      <div className="relative rounded-2xl overflow-hidden p-8 flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-border">
         {heroImage && <div 
            className="absolute inset-0 bg-cover bg-center opacity-10" 
            style={{ backgroundImage: `url(${heroImage.imageUrl})`}}
            data-ai-hint={heroImage.imageHint}
        />}
        <div className="relative flex-1">
            <p className="text-xs font-bold tracking-widest text-indigo-400 uppercase">Continue Watching</p>
            <h2 className="text-4xl font-bold font-headline mt-2 text-white">{heroCourse.title}</h2>
        </div>
        <div className="relative flex items-center gap-6">
            <CircularProgress value={heroCourse.progress} />
             <Button asChild size="lg" className="h-14 px-8 text-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 border-none">
                <Link href={`/courses/${heroCourse.id}`}>
                    <Play className="mr-3 h-5 w-5" />
                    Resume Lesson
                </Link>
            </Button>
        </div>
      </div>
      )}

      {/* Filters and Search */}
       <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative w-full md:w-auto md:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search courses..." className="pl-10" />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            {filterCategories.map(category => (
                <Button 
                    key={category} 
                    variant={activeFilter === category ? 'default' : 'outline'} 
                    size="sm" 
                    onClick={() => setActiveFilter(category)}
                    className="shrink-0"
                >
                    {category}
                </Button>
            ))}
        </div>
      </div>

       {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
