'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Briefcase, BarChart, FileJson } from 'lucide-react';
import type { InterviewConfig } from './interview-session';

interface InterviewLobbyProps {
  onStart: (config: InterviewConfig) => void;
}

export function InterviewLobby({ onStart }: InterviewLobbyProps) {
  const [config, setConfig] = useState<InterviewConfig>({
    company: 'Google',
    difficulty: 'Mid-Level',
    topic: 'System Design',
  });

  const handleStart = () => {
    onStart(config);
  };
  
  const handleChange = (key: keyof InterviewConfig, value: string) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  }

  return (
    <div className="flex items-center justify-center h-full p-4">
      <Card className="w-full max-w-md animate-in fade-in-50 zoom-in-95">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold font-headline">The Iron Room</CardTitle>
          <CardDescription>Prepare for your technical interview. Select your challenge.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="company" className="flex items-center gap-2"><Briefcase className="h-4 w-4" /> Target Company</Label>
            <Select value={config.company} onValueChange={(v) => handleChange('company', v)}>
              <SelectTrigger id="company">
                <SelectValue placeholder="Select a company" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Google">Google</SelectItem>
                <SelectItem value="Netflix">Netflix</SelectItem>
                <SelectItem value="Startup">High-Growth Startup</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="difficulty" className="flex items-center gap-2"><BarChart className="h-4 w-4" /> Difficulty</Label>
            <Select value={config.difficulty} onValueChange={(v) => handleChange('difficulty', v)}>
              <SelectTrigger id="difficulty">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Junior">Junior</SelectItem>
                <SelectItem value="Mid-Level">Mid-Level</SelectItem>
                <SelectItem value="Senior">Senior</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="topic" className="flex items-center gap-2"><FileJson className="h-4 w-4" /> Topic</Label>
            <Select value={config.topic} onValueChange={(v) => handleChange('topic', v)}>
              <SelectTrigger id="topic">
                <SelectValue placeholder="Select topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="System Design">System Design</SelectItem>
                <SelectItem value="Data Structures & Algorithms">Data Structures & Algorithms</SelectItem>
                <SelectItem value="React Lifecycle">React Lifecycle</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleStart} className="w-full h-12 text-lg">Start Interview</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
