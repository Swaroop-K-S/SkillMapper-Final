
'use client';

import {
  CheckCircle2,
  Code,
  FileText,
  Lock,
  PlayCircle,
  Users,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { Course } from '@/lib/data';

type Lesson = Course['syllabus'][0]['lessons'][0];

interface LessonPlaylistProps {
  course: Course;
  currentLessonTitle: string;
  onLessonClick: (lesson: Lesson) => void;
}

const LessonIcon = ({
  status,
  type,
  isCurrent,
}: {
  status: Lesson['status'];
  type: Lesson['type'];
  isCurrent: boolean;
}) => {
  if (isCurrent) {
    return <PlayCircle className="h-5 w-5 text-indigo-400 animate-pulse" />;
  }
  if (status === 'completed') {
    return <CheckCircle2 className="h-5 w-5 text-green-500" />;
  }
  if (status === 'locked') {
    return <Lock className="h-5 w-5 text-muted-foreground" />;
  }
  // Default 'pending' icon
  switch (type) {
    case 'video':
      return <PlayCircle className="h-5 w-5 text-muted-foreground" />;
    case 'reading':
      return <FileText className="h-5 w-5 text-muted-foreground" />;
    case 'coding':
      return <Code className="h-5 w-5 text-muted-foreground" />;
    case 'roleplay':
      return <Users className="h-5 w-5 text-muted-foreground" />;
    default:
      return <div className="h-5 w-5" />;
  }
};

export function LessonPlaylist({
  course,
  currentLessonTitle,
  onLessonClick,
}: LessonPlaylistProps) {
  const defaultModule = course.syllabus.findIndex((module) =>
    module.lessons.some((l) => l.title === currentLessonTitle)
  );

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultModule !== -1 ? `item-${defaultModule}` : undefined}
      className="w-full"
    >
      {course.syllabus.map((module, index) => (
        <AccordionItem key={index} value={`item-${index}`} className="border-b-0">
          <AccordionTrigger className="text-sm font-semibold hover:no-underline py-3">
            {module.title}
          </AccordionTrigger>
          <AccordionContent className="pl-2">
            <div className="space-y-1">
              {module.lessons.map((lesson, lessonIndex) => {
                const isCurrent = lesson.title === currentLessonTitle;
                return (
                  <button
                    key={lessonIndex}
                    onClick={() => lesson.status !== 'locked' && onLessonClick(lesson)}
                    disabled={lesson.status === 'locked'}
                    className={cn(
                      'flex items-center w-full text-left justify-between p-2 rounded-md transition-colors',
                      isCurrent
                        ? 'bg-indigo-500/10 text-white'
                        : 'hover:bg-slate-800',
                      lesson.status === 'locked'
                        ? 'cursor-not-allowed opacity-50'
                        : 'cursor-pointer'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <LessonIcon
                        status={lesson.status}
                        type={lesson.type}
                        isCurrent={isCurrent}
                      />
                      <span className="text-xs">{lesson.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {lesson.duration}m
                    </span>
                  </button>
                );
              })}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
