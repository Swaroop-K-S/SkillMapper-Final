
'use client';

import { useState } from 'react';
import { useDrag } from 'react-dnd';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { GripVertical, Zap, Coffee } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';

export type ExternalEvent = {
  title: string;
  energy: 'High' | 'Low';
};

const initialTasks: ExternalEvent[] = [
  { title: 'Review documentation for Stripe API', energy: 'Low' },
  { title: 'Refactor authentication flow', energy: 'High' },
  { title: 'Write unit tests for checkout page', energy: 'High' },
  { title: 'Update project dependencies', energy: 'Low' },
  { title: 'Brainstorm new feature ideas', energy: 'Low' },
  { title: 'Debug CSS issue on mobile', energy: 'High' },
];

const DraggableTask = ({ event }: { event: ExternalEvent }) => {
  const [{ isDragging }, drag, preview] = useDrag(() => ({
    type: 'EVENT',
    item: { event },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const getIcon = () => {
    return event.energy === 'High' ? (
      <Zap className="h-4 w-4 text-yellow-500" />
    ) : (
      <Coffee className="h-4 w-4 text-blue-500" />
    );
  };

  return (
    <div
      ref={drag}
      className={cn(
        'flex items-center gap-2 p-3 mb-2 rounded-lg bg-slate-800 cursor-move border border-slate-700 hover:bg-slate-700/50',
        isDragging && 'opacity-50'
      )}
    >
      <GripVertical className="h-5 w-5 text-slate-500" />
      {getIcon()}
      <span className="text-sm font-medium">{event.title}</span>
    </div>
  );
};

export function TaskBacklog() {
  const [filter, setFilter] = useState<'All' | 'High' | 'Low'>('All');
  const [tasks, setTasks] = useState(initialTasks);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'All') return true;
    return task.energy === filter;
  });

  return (
    <Card className="bg-slate-900 border-slate-800 h-full flex flex-col">
      <CardHeader>
        <CardTitle>Task Backlog</CardTitle>
        <div className="flex items-center gap-2 pt-2">
          <Button
            size="sm"
            variant={filter === 'All' ? 'secondary' : 'ghost'}
            onClick={() => setFilter('All')}
            className="text-xs"
          >
            All
          </Button>
          <Button
            size="sm"
            variant={filter === 'High' ? 'secondary' : 'ghost'}
            onClick={() => setFilter('High')}
            className="text-xs flex items-center gap-1"
          >
            <Zap className="h-3 w-3" /> High Energy
          </Button>
          <Button
            size="sm"
            variant={filter === 'Low' ? 'secondary' : 'ghost'}
            onClick={() => setFilter('Low')}
            className="text-xs flex items-center gap-1"
          >
            <Coffee className="h-3 w-3" /> Low Energy
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-2">
        <ScrollArea className="h-full pr-2">
            {filteredTasks.map((event, index) => (
                <DraggableTask key={index} event={event} />
            ))}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
