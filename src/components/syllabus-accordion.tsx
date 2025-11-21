
'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, Lock, PlayCircle, FileText, Code, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

type Lesson = {
    title: string;
    type: 'video' | 'reading' | 'coding' | 'roleplay';
    duration: number;
    status: 'completed' | 'current' | 'locked';
}

type Module = {
    title: string;
    lessons: Lesson[];
}

interface SyllabusAccordionProps {
    syllabus: Module[];
}

const LessonIcon = ({ status, type }: { status: Lesson['status'], type: Lesson['type'] }) => {
    if (status === 'completed') {
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
    }
    if (status === 'current') {
        return <PlayCircle className="h-5 w-5 text-white" />;
    }
    if (status === 'locked') {
        switch (type) {
            case 'video': return <PlayCircle className="h-5 w-5 text-muted-foreground" />;
            case 'reading': return <FileText className="h-5 w-5 text-muted-foreground" />;
            case 'coding': return <Code className="h-5 w-5 text-muted-foreground" />;
            case 'roleplay': return <Users className="h-5 w-5 text-muted-foreground" />;
            default: return <Lock className="h-5 w-5 text-muted-foreground" />;
        }
    }
    return null;
}

export function SyllabusAccordion({ syllabus }: SyllabusAccordionProps) {
    // Find the current module to open by default
    const defaultModule = syllabus.findIndex(module => module.lessons.some(l => l.status === 'current'));
    const isModuleLocked = (module: Module) => module.lessons.every(l => l.status === 'locked');

    return (
        <Accordion type="single" collapsible defaultValue={defaultModule !== -1 ? `item-${defaultModule}` : undefined} className="w-full">
            {syllabus.map((module, index) => (
                <AccordionItem 
                    key={index} 
                    value={`item-${index}`} 
                    disabled={isModuleLocked(module)}
                    className={cn(isModuleLocked(module) && "opacity-50")}
                >
                    <AccordionTrigger>
                        <div className="flex items-center gap-2">
                             {isModuleLocked(module) && <Lock className="h-4 w-4 text-muted-foreground" />}
                             {module.title}
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-2">
                            {module.lessons.map((lesson, lessonIndex) => (
                                <div
                                    key={lessonIndex}
                                    className={cn(
                                        "flex items-center justify-between p-3 rounded-md",
                                        lesson.status === 'current' ? 'bg-indigo-500/10' : 'hover:bg-muted/50'
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <LessonIcon status={lesson.status} type={lesson.type} />
                                        <span className={cn(
                                            "font-medium",
                                            lesson.status === 'locked' && 'text-muted-foreground',
                                            lesson.status === 'current' && 'text-white'
                                        )}>
                                            {lesson.title}
                                        </span>
                                    </div>
                                    <span className={cn(
                                        "text-sm",
                                         lesson.status === 'locked' ? 'text-muted-foreground' : 'text-foreground'
                                    )}>
                                        {lesson.duration} min
                                    </span>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    )
}
