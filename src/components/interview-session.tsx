
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CodeSpaceWidget } from './codespace-widget';
import { Bot, User, Mic, Loader2, Flag, Timer, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import Markdown from 'react-markdown';
import { contextualChat } from '@/ai/flows/contextual-chat';
import { evaluateInterviewAnswer, InterviewEvaluationOutput } from '@/ai/flows/evaluate-interview-answer';
import { useToast } from '@/hooks/use-toast';

export interface InterviewConfig {
  company: string;
  difficulty: string;
  topic: string;
}

interface InterviewSessionProps {
  config: InterviewConfig;
  onEnd: () => void;
}

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const Whiteboard = () => (
    <div className="h-full w-full bg-slate-800/50 flex items-center justify-center text-muted-foreground rounded-b-lg">
        <p>Whiteboard feature coming soon.</p>
    </div>
);

export function InterviewSession({ config, onEnd }: InterviewSessionProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 minutes in seconds
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (timeLeft <= 0) {
        onEnd();
        toast({
            title: "Time's Up!",
            description: "The interview session has ended.",
            variant: "destructive"
        });
        return;
    }

    const timer = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onEnd, toast]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };


  const getSystemPrompt = () => `
    You are a senior technical interviewer at ${config.company}. 
    Your demeanor is professional, slightly strict, but fair. 
    Do not be overly friendly or conversational. Get straight to the point.
    Your goal is to assess the candidate's skills in ${config.topic} for a ${config.difficulty} role.

    Start by greeting the candidate and presenting the first interview question related to ${config.topic}.
    The question should be appropriate for a ${config.difficulty} candidate.
    Do not provide the solution. Wait for the candidate to respond and provide their solution.
    If they ask for clarifying questions, answer them concisely.
    If they are stuck, provide a small, high-level hint.
  `;

  const startInterview = async () => {
    setIsLoading(true);
    try {
        const stream = await contextualChat({ systemPrompt: getSystemPrompt(), message: 'Begin the interview.' });
        let assistantResponse = '';
        setMessages([{ role: 'assistant', content: '' }]);

        for await (const chunk of stream) {
            assistantResponse += chunk.text;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[0].content = assistantResponse;
                return newMessages;
            });
        }
    } catch (error) {
        console.error("Error starting interview:", error);
        setMessages([{ role: 'assistant', content: 'There was an error starting the session. Please try again.' }]);
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
    startInterview();
  }, [config]);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const chatHistory = messages.map(m => `${m.role}: ${m.content}`).join('\n');
        const stream = await contextualChat({ systemPrompt: getSystemPrompt(), message: `${chatHistory}\nuser: ${input}` });

        let assistantResponse = '';
        setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

        for await (const chunk of stream) {
            assistantResponse += chunk.text;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].content = assistantResponse;
                return newMessages;
            });
        }
    } catch (error) {
        console.error("Error sending message:", error);
        setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, an error occurred.' }]);
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleSubmitAnswer = async () => {
    // In a real app, you'd get the code from the editor state.
    // For now, we'll use a placeholder.
    const code = `console.log("This is the candidate's code solution.");`;
    setIsEvaluating(true);
    toast({ title: "Submitting answer for evaluation..." });
    
    try {
        const result = await evaluateInterviewAnswer({
            ...config,
            chatHistory: JSON.stringify(messages),
            code: code,
        });

        toast({
            title: `Evaluation: ${result.pass ? 'Pass' : 'Fail'}`,
            description: "AI feedback has been added to the chat.",
            duration: 5000,
        });
        
        const feedbackMessage: Message = {
            role: 'assistant',
            content: `
**---EVALUATION---**

**Result:** ${result.pass ? 'PASS' : 'FAIL'}
**Time Complexity:** ${result.timeComplexity}
**Space Complexity:** ${result.spaceComplexity}

**Feedback:**
${result.feedback}
            `
        };
        setMessages(prev => [...prev, feedbackMessage]);

    } catch (error) {
        console.error("Error evaluating answer:", error);
        toast({
            title: "Evaluation Failed",
            description: "Could not get feedback from the AI at this time.",
            variant: "destructive"
        });
    } finally {
        setIsEvaluating(false);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-full">
      {/* Left: Chat */}
      <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800">
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="p-6 space-y-6">
            {messages.map((message, index) => (
              <div key={index} className={cn("flex items-start gap-4", message.role === 'user' ? 'justify-end' : '')}>
                {message.role === 'assistant' && <div className="h-8 w-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground flex-shrink-0"><Bot className="h-5 w-5" /></div>}
                <div className={cn("p-3 rounded-lg max-w-[85%] text-sm prose prose-invert prose-p:my-0", message.role === 'assistant' ? 'bg-slate-800' : 'bg-primary text-primary-foreground prose-p:text-primary-foreground')}>
                   <Markdown>{message.content}</Markdown>
                </div>
                 {message.role === 'user' && <div className="h-8 w-8 rounded-full flex items-center justify-center bg-card text-card-foreground flex-shrink-0"><User className="h-5 w-5" /></div>}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-4">
                 <div className="h-8 w-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground flex-shrink-0"><Bot className="h-5 w-5" /></div>
                <div className="p-3 rounded-lg bg-slate-800">
                   <div className="flex items-center gap-2">
                       <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                       <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                       <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse"></div>
                   </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t border-slate-800 bg-slate-900">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Textarea
              placeholder="Type your response..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading || isEvaluating}
              className="flex-1 resize-none"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                }
              }}
            />
            <Button variant="ghost" size="icon" type="button" disabled={isLoading || isEvaluating}><Mic className="h-5 w-5" /></Button>
          </form>
        </div>
      </div>
      {/* Right: Whiteboard/Code */}
      <div className="flex flex-col h-full bg-slate-950">
        <Tabs defaultValue="code" className="flex-1 flex flex-col">
          <div className="flex justify-between items-center px-4 py-2 border-b border-slate-800">
            <TabsList>
              <TabsTrigger value="code">Code Editor</TabsTrigger>
              <TabsTrigger value="whiteboard">Whiteboard</TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-4">
                 <div className={cn("flex items-center gap-2 font-mono text-lg", timeLeft < 300 && "text-red-500 animate-pulse")}>
                    <Timer className="h-5 w-5" />
                    {formatTime(timeLeft)}
                 </div>
                 <Button variant="destructive" size="sm" onClick={onEnd}>
                    <Flag className="mr-2 h-4 w-4" /> End Interview
                </Button>
            </div>
          </div>
          <TabsContent value="code" className="flex-1 mt-0">
             <CodeSpaceWidget />
          </TabsContent>
          <TabsContent value="whiteboard" className="flex-1 mt-0">
            <Whiteboard />
          </TabsContent>
        </Tabs>
        <div className="p-4 border-t border-slate-800">
          <Button className="w-full h-12 text-lg" onClick={handleSubmitAnswer} disabled={isEvaluating}>
            {isEvaluating ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Sparkles className="mr-2 h-5 w-5" />}
            Submit & Evaluate
          </Button>
        </div>
      </div>
    </div>
  );
}
