
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Sparkles, Send, X, Bot, GripHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback } from './ui/avatar';
import { studentData } from '@/lib/data';
import { contextualChat } from '@/ai/flows/contextual-chat';
import Markdown from 'react-markdown';
import { useResizable } from '@/hooks/use-resizable';


type Message = {
    role: 'user' | 'assistant';
    content: string;
};

export function GeminiAssistantButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
        role: 'assistant',
        content: "Welcome! I'm your AI guide. How can I help you with your career journey today?"
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { size, isResizing, handleMouseDown } = useResizable({
    ref: chatContainerRef,
    initialSize: { width: 350, height: 500 },
    minSize: { width: 300, height: 300 },
  });

  const pathname = usePathname();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages]);

  const getSystemPrompt = () => {
    if (pathname.startsWith('/student/projects')) {
        return "System: The user is looking at their projects. They might need technical help with React, Next.js, or general web development concepts. Keep your answers concise and provide code examples where helpful.";
    }
    if (pathname.startsWith('/student')) {
        const readiness = studentData.readinessScore;
        return `System: The user is looking at their main dashboard. Their current job readiness score is ${readiness}%. They might be looking for motivation or guidance on what to do next. Keep answers brief, encouraging, and action-oriented.`;
    }
    return "System: You are a helpful AI assistant for a career development platform. Keep your answers concise and friendly.";
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const systemPrompt = getSystemPrompt();
        const stream = await contextualChat({ systemPrompt, message: input });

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
        console.error("Error calling AI flow:", error);
        setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I seem to be having trouble connecting. Please try again in a moment.' }]);
    } finally {
        setIsLoading(false);
    }
  }

  if (pathname.startsWith('/studio') || pathname.startsWith('/interview') || pathname.startsWith('/courses/[id]/learn')) {
    return null;
  }

  return (
    <>
      {isOpen && (
        <div 
          ref={chatContainerRef}
          className="fixed bottom-24 right-8 z-50 bg-background rounded-xl shadow-2xl border flex flex-col transition-opacity duration-300 ease-in-out animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4"
          style={{ 
            width: size.width, 
            height: size.height,
            userSelect: isResizing ? 'none' : 'auto'
          }}
        >
           <div
            onMouseDown={handleMouseDown}
            className="absolute -top-1 -left-1 w-4 h-4 cursor-nwse-resize group"
            title="Resize"
          >
            <GripHorizontal className="h-3 w-3 absolute top-1 left-1 text-muted-foreground/50 rotate-45 group-hover:text-foreground transition-colors" />
          </div>
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-sm font-semibold flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                Gemini AI Guide
            </h3>
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <ScrollArea className="flex-1" ref={scrollAreaRef as any}>
            <div className="p-4 space-y-4">
                {messages.map((message, index) => (
                    <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : '')}>
                        {message.role === 'assistant' && (
                            <Avatar className='h-6 w-6'>
                                <AvatarFallback className='bg-primary text-primary-foreground'>
                                    <Bot className="h-4 w-4" />
                                </AvatarFallback>
                            </Avatar>
                        )}
                        <div className={cn("p-3 rounded-lg max-w-[85%] text-sm", message.role === 'assistant' ? 'bg-muted' : 'bg-primary text-primary-foreground')}>
                           <Markdown
                             components={{
                                pre: ({node, ...props}) => <pre className="bg-background/50 text-foreground p-2 my-2 rounded-md overflow-x-auto" {...props} />,
                                code: ({node, ...props}) => <code className="font-code text-xs" {...props} />,
                            }}
                           >{message.content}</Markdown>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-start gap-3">
                        <Avatar className='h-6 w-6'>
                            <AvatarFallback className='bg-primary text-primary-foreground'>
                                <Bot className="h-4 w-4" />
                            </AvatarFallback>
                        </Avatar>
                        <div className="p-3 rounded-lg bg-muted">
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
          <div className="p-4 border-t">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <Input placeholder="Ask Gemini..." className="flex-1" value={input} onChange={(e) => setInput(e.target.value)} disabled={isLoading} />
              <Button size="icon" type="submit" disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
      <div className="fixed bottom-8 right-8 z-50">
        <Button
          className={cn(
            'w-14 h-14 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:scale-105 transition-transform duration-200 animate-pulse-glow',
            isOpen && 'scale-0'
          )}
          onClick={() => setIsOpen(true)}
        >
          <Sparkles className="h-7 w-7" />
        </Button>
      </div>
    </>
  );
}
