
'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Clock, Send, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';
import { Task } from '@/lib/data';
import { Separator } from './ui/separator';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface McqDialogProps {
  task: Task;
  children: React.ReactNode;
}

const mockMcqQuestions = [
    {
        question: "What is the primary purpose of a 'stand-up' meeting in Agile development?",
        options: [
            "To provide detailed status reports to management.",
            "To quickly synchronize the team and identify blockers.",
            "To brainstorm new features for the next sprint.",
            "To conduct in-depth code reviews."
        ],
        answer: "To quickly synchronize the team and identify blockers."
    },
    {
        question: "When giving peer feedback, which approach is most constructive?",
        options: [
            "Focusing only on what was done wrong.",
            "Using vague and general praise.",
            "Being specific with examples and focusing on behavior, not personality.",
            "Comparing the person's work to someone else's."
        ],
        answer: "Being specific with examples and focusing on behavior, not personality."
    }
];

export function McqDialog({ task, children }: McqDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [timeLeft, setTimeLeft] = useState(task.estMinutes * 60);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
    const [lockTime, setLockTime] = useState(0);
    const { toast } = useToast();

    const currentQuestion = mockMcqQuestions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === mockMcqQuestions.length - 1;

    useEffect(() => {
        if (!isOpen) return;

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'hidden') {
                setIsOpen(false);
                toast({
                    title: "Quiz Closed Automatically",
                    description: "The quiz was terminated because you switched to another tab or window.",
                    variant: "destructive",
                    duration: 5000,
                });
            }
        };
        
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        }
    }, [isOpen, toast]);

    useEffect(() => {
        if (isOpen) {
            const totalTime = task.estMinutes * 60;
            setTimeLeft(totalTime);
            setLockTime(totalTime * 0.6); // Lock for the first 40%, so unlock when 60% is left
            setCurrentQuestionIndex(0);
            setSelectedAnswers({});
        }
    }, [isOpen, task.estMinutes]);

    useEffect(() => {
        if (!isOpen || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((prevTime) => prevTime - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [isOpen, timeLeft]);

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleAnswerSelect = (value: string) => {
        setSelectedAnswers(prev => ({
            ...prev,
            [currentQuestionIndex]: value
        }));
    };

    const handleOpenChange = (open: boolean) => {
        if (!open && timeLeft > lockTime) {
             toast({
                title: "Quiz Locked",
                description: `You cannot close the quiz for the first ${formatTime(task.estMinutes * 60 - lockTime)} minutes.`,
                variant: "destructive"
            });
            return;
        }
        setIsOpen(open);
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-2xl select-none">
                <DialogHeader>
                    <DialogTitle>{task.title}</DialogTitle>
                    <DialogDescription>
                        {task.description}
                    </DialogDescription>
                    <div className="mt-2 text-xs text-amber-600 p-2 bg-amber-500/10 rounded-md flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Switching tabs will automatically close the quiz. Copying text is disabled.</span>
                    </div>
                </DialogHeader>

                <div className="flex items-center justify-between text-lg font-semibold">
                    <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {mockMcqQuestions.length}</p>
                    <div className="flex items-center text-primary">
                        <Clock className="mr-2 h-5 w-5" />
                        <span>{formatTime(timeLeft)}</span>
                    </div>
                </div>

                <Separator />
                
                <div className="space-y-6 py-4 min-h-[200px]">
                    <div className="space-y-3">
                        <p className="font-medium">{currentQuestion.question}</p>
                        <RadioGroup 
                            value={selectedAnswers[currentQuestionIndex]}
                            onValueChange={handleAnswerSelect}
                        >
                            {currentQuestion.options.map((option, i) => (
                                <div key={i} className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted">
                                    <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${i}`} />
                                    <Label htmlFor={`q${currentQuestionIndex}-o${i}`} className="flex-1 cursor-pointer">{option}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>
                </div>

                <DialogFooter className="justify-between">
                    <Button 
                        variant="outline"
                        onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
                        disabled={currentQuestionIndex === 0}
                    >
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Previous
                    </Button>
                    
                    {isLastQuestion ? (
                        <Button onClick={() => setIsOpen(false)}>
                            <Send className="mr-2 h-4 w-4" />
                            Submit Answers
                        </Button>
                    ) : (
                         <Button onClick={() => setCurrentQuestionIndex(prev => prev + 1)}>
                            Next
                            <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
