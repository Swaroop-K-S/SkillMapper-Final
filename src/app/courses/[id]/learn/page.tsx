
'use client';

import { useState, useRef } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import { courseData } from '@/lib/data';
import {
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  ListVideo,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { SmartNotepad } from '@/components/smart-notepad';
import { LessonPlaylist } from '@/components/lesson-playlist';
import ReactPlayer from 'react-player';
import confetti from 'canvas-confetti';
import { useToast } from '@/hooks/use-toast';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function LessonPlayerPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const playerRef = useRef<ReactPlayer>(null);

  const course = courseData.find((c) => c.id === params.id);

  // For this demo, let's find the first 'current' lesson.
  const [currentLesson, setCurrentLesson] = useState(() => {
    if (!course) return null;
    for (const module of course.syllabus) {
      const lesson = module.lessons.find((l) => l.status === 'current');
      if (lesson) return lesson;
    }
    return course.syllabus[0]?.lessons[0] || null;
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (!course || !currentLesson) {
    notFound();
  }

  const handleLessonComplete = () => {
    toast({
      title: 'Lesson Complete!',
      description: '+50 XP Earned!',
    });

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    // Find next lesson and navigate
    let nextLessonFound = false;
    for (const module of course.syllabus) {
      const currentIndex = module.lessons.findIndex(
        (l) => l.title === currentLesson.title
      );
      if (currentIndex !== -1 && currentIndex < module.lessons.length - 1) {
        setCurrentLesson(module.lessons[currentIndex + 1]);
        nextLessonFound = true;
        break;
      }
    }

    if (!nextLessonFound) {
      toast({ title: 'Course Complete!', variant: 'default' });
      router.push(`/courses/${course.id}`);
    }
  };

  const handleTimestampClick = (time: number) => {
    playerRef.current?.seekTo(time, 'seconds');
  };

  return (
    <TooltipProvider>
      <div className="h-screen w-screen grid grid-cols-12 overflow-hidden">
        {/* Left Sidebar (Playlist) */}
        <aside
          className={cn(
            'col-span-3 xl:col-span-2 bg-slate-900/70 border-r border-slate-800 transition-all duration-300 ease-in-out',
            isSidebarOpen ? 'ml-0' : '-ml-[calc(25%-48px)] xl:-ml-[calc(16.666%-48px)]'
          )}
        >
          <div className="relative h-full">
            <div className="p-4 flex flex-col h-full">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <ListVideo className="h-5 w-5" />
                Lessons
              </h2>
              <div className="mt-4 flex-1 overflow-y-auto no-scrollbar">
                <LessonPlaylist
                  course={course}
                  currentLessonTitle={currentLesson.title}
                  onLessonClick={setCurrentLesson}
                />
              </div>
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-3 -right-10 h-8 w-8 bg-slate-800/50 hover:bg-slate-700"
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                  {isSidebarOpen ? (
                    <ChevronsLeft className="h-5 w-5" />
                  ) : (
                    <ChevronsRight className="h-5 w-5" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{isSidebarOpen ? 'Collapse Playlist' : 'Expand Playlist'}</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </aside>

        {/* Center Content (Video Player) */}
        <main className="col-span-6 xl:col-span-7 flex flex-col h-screen">
          <header className="p-4 flex items-center justify-between">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href={`/courses/${course.id}`}>
                      <ChevronLeft className="h-4 w-4 mr-2" />
                      {course.title}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{currentLesson.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>
          <div className="flex-1 flex items-center justify-center p-4">
            <div
              className="relative aspect-video w-full max-w-4xl rounded-lg overflow-hidden bg-black shadow-[0_0_50px_rgba(79,70,229,0.2)]"
            >
              <ReactPlayer
                ref={playerRef}
                url="https://www.youtube.com/watch?v=dQw4w9WgXcQ" // Placeholder video
                width="100%"
                height="100%"
                controls
                playing
                className="absolute top-0 left-0"
              />
            </div>
          </div>
          <footer className="p-4 text-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white"
              onClick={handleLessonComplete}
            >
              Complete Lesson
            </Button>
          </footer>
        </main>

        {/* Right Sidebar (Smart Tools) */}
        <aside className="col-span-3 xl:col-span-3 bg-slate-900 border-l border-slate-800 h-screen flex flex-col">
          <SmartNotepad
            playerRef={playerRef}
            onTimestampClick={handleTimestampClick}
          />
        </aside>
      </div>
    </TooltipProvider>
  );
}
