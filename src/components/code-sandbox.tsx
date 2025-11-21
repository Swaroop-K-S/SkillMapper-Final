
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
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
import { Code2, Play, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { explainCode } from '@/ai/flows/explain-code';
import { useToast } from '@/hooks/use-toast';
import Markdown from 'react-markdown';

export function CodeSandbox() {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isExplaining, setIsExplaining] = useState(false);
  const { toast } = useToast();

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
  
  const handleExplainCode = async () => {
    if (!code) {
        toast({
            title: "No code to explain",
            description: "Please enter some code in the editor.",
            variant: "destructive"
        });
        return;
    }
    setIsExplaining(true);
    setOutput("Asking AI to explain the code...");
    try {
        const result = await explainCode({ code, language });
        setOutput(result.explanation);
    } catch (error) {
        console.error(error);
        setOutput("Sorry, I couldn't explain the code at the moment.");
    } finally {
        setIsExplaining(false);
    }
  }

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
        <Button variant="ghost" className="h-8 w-8 p-0">
          <Code2 className="h-5 w-5" />
          <span className="sr-only">Open Code Sandbox</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Code Scratchpad</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    className="h-[300px] font-code text-sm"
                />
            </div>
            <div className="flex flex-col gap-4">
                 <div className="flex-1 rounded-md bg-muted p-4 overflow-auto">
                    <p className="text-sm font-medium mb-2">Output</p>
                    <div className={cn("text-sm whitespace-pre-wrap", output.startsWith('Error:') && "text-destructive")}>
                        <Markdown
                             components={{
                                pre: ({node, ...props}) => <pre className="bg-background p-2 rounded-md" {...props} />,
                                code: ({node, ...props}) => <code className="font-code" {...props} />,
                            }}
                        >{output}</Markdown>
                    </div>
                 </div>
            </div>
        </div>
        <DialogFooter className="gap-2 sm:justify-end">
          <Button variant="secondary" onClick={handleExplainCode} disabled={isExplaining || isRunning}>
              <Sparkles className="mr-2 h-4 w-4" />
              {isExplaining ? 'Explaining...' : 'Explain Code'}
          </Button>
          <Button onClick={handleRunCode} disabled={isRunning || isExplaining}>
            <Play className="mr-2 h-4 w-4" />
            {isRunning ? 'Running...' : 'Run Code'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
