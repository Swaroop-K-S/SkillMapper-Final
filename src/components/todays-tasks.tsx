
'use client';

import { useMemo } from 'react';
import { tasks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { ListChecks } from 'lucide-react';
import Link from 'next/link';

export function TodaysTasks() {
  const incompleteTasks = useMemo(() => tasks.filter(task => !task.completed).slice(0, 5), []);

  return (
    <div className='h-full flex flex-col'>
      <div className="flex-1 space-y-3 overflow-y-auto pr-2">
        {incompleteTasks.map((task) => (
          <div key={task.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-white/5">
            <Checkbox id={`task-${task.id}`} className="mt-1" />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor={`task-${task.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {task.title}
              </Label>
              <p className="text-sm text-muted-foreground">{task.estMinutes} mins &bull; {task.points} XP</p>
            </div>
          </div>
        ))}
      </div>
      <div className='pt-4'>
        <Button asChild variant="outline" className="w-full">
            <Link href="/student/tasks">View All Tasks</Link>
        </Button>
      </div>
    </div>
  );
}

