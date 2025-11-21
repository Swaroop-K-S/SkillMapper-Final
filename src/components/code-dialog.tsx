
'use client';

import { useState } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Task } from '@/lib/data';

interface CodeDialogProps {
  task: Task;
  children: React.ReactNode;
}

export function CodeDialog({ task, children }: CodeDialogProps) {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Running code...');

    // Simulate code execution
    setTimeout(() => {
      try {
        let result;
        if (language === 'javascript') {
          // This is a simplified and unsafe way to "run" JS.
          // In a real app, this MUST be done in a secure web worker or a remote sandbox.
          result = new Function(code)();
        } else if (language === 'python') {
           result = `Simulated Python output for:\n\n${code}`;
        }
        setOutput(result !== undefined ? String(result) : 'Execution finished. No output.');
      } catch (error) {
        if (error instanceof Error) {
            setOutput(`Error: ${error.message}`);
        } else {
            setOutput('An unknown error occurred.');
        }
      }
      setIsRunning(false);
    }, 500);
  };

  const getPlaceholder = () => {
    if (language === 'javascript') {
        return 'console.log("Hello, World!");';
    }
    if (language === 'python') {
        return 'print("Hello, World!")';
    }
    return 'Enter your code here...';
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{task.title}</DialogTitle>
          <DialogDescription>{task.description}</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-0">
            <div className="flex flex-col gap-4">
                 <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                    </SelectContent>
                </Select>
                <Textarea
                    placeholder={getPlaceholder()}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="flex-1 font-code text-sm resize-none"
                />
            </div>
            <div className="flex flex-col gap-4">
                 <div className="flex-1 rounded-md bg-muted p-4 overflow-auto">
                    <p className="text-sm font-medium mb-2">Output</p>
                    <pre className={cn("text-sm whitespace-pre-wrap", output.startsWith('Error:') && "text-destructive")}>
                        <code>{output}</code>
                    </pre>
                 </div>
            </div>
        </div>
        <DialogFooter>
          <Button onClick={handleRunCode} disabled={isRunning}>
            <Play className="mr-2 h-4 w-4" />
            {isRunning ? 'Running...' : 'Run Code'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
