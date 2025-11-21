
'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Play, Square, Timer } from 'lucide-react';

interface FocusTimerWidgetProps {
  onLogSession: (session: { title: string; start: Date; end: Date }) => void;
}

export function FocusTimerWidget({ onLogSession }: FocusTimerWidgetProps) {
  const [isActive, setIsActive] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const startTimeRef = useRef<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setElapsedTime(Date.now() - (startTimeRef.current?.getTime() ?? 0));
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive]);

  const handleStart = () => {
    startTimeRef.current = new Date();
    setElapsedTime(0);
    setIsActive(true);
  };

  const handleStop = () => {
    setIsActive(false);
    const endTime = new Date();
    const title = window.prompt('What did you work on?');

    if (title && startTimeRef.current) {
      onLogSession({
        title,
        start: startTimeRef.current,
        end: endTime,
      });
    }
    setElapsedTime(0);
  };

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Timer className="h-5 w-5" />
          Smart Focus Timer
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4">
        <div className="font-mono text-5xl font-bold tracking-tighter text-white">
          {formatTime(elapsedTime)}
        </div>
        <Button
          onClick={isActive ? handleStop : handleStart}
          className="w-full"
          variant={isActive ? 'destructive' : 'default'}
        >
          {isActive ? (
            <Square className="mr-2 h-4 w-4" />
          ) : (
            <Play className="mr-2 h-4 w-4" />
          )}
          {isActive ? 'Stop & Log' : 'Start Focus'}
        </Button>
      </CardContent>
    </Card>
  );
}
