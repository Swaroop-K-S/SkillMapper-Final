
'use client';

import { ToolbarProps } from 'react-big-calendar';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Edit, Target } from 'lucide-react';
import { Progress } from './ui/progress';
import { MyEvent } from '@/app/schedule/page';
import moment from 'moment';
import { useMemo } from 'react';

type StrategicToolbarProps = ToolbarProps & {
  allEvents: MyEvent[];
  onAutoReschedule: () => void;
};

export const StrategicToolbar = ({
  onNavigate,
  label,
  date,
  view,
  allEvents,
}: StrategicToolbarProps) => {

  const sprintVelocity = useMemo(() => {
    if (!view) return { completed: 0, total: 0, percentage: 0 };
    
    const rangeStart = moment(date).startOf(view).toDate();
    const rangeEnd = moment(date).endOf(view).toDate();

    const eventsInView = allEvents.filter(event => 
        moment(event.start).isBetween(rangeStart, rangeEnd, undefined, '[]') ||
        moment(event.end).isBetween(rangeStart, rangeEnd, undefined, '[]')
    );
    
    const workLogs = eventsInView.filter(e => e.type === 'work_log');
    const todos = eventsInView.filter(e => e.type === 'todo');

    const completed = workLogs.length;
    const total = workLogs.length + todos.length;

    return {
        completed,
        total,
        percentage: total > 0 ? (completed / total) * 100 : 0
    }
  }, [date, view, allEvents]);


  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full p-4 mb-4 bg-slate-900/50 rounded-xl border border-slate-800 gap-4">
      {/* Left: North Star Goal */}
      <div className="flex items-center gap-3">
         <Target className="w-5 h-5 text-indigo-500" />
         <span className="text-slate-200 font-medium">
          Target: Full Stack Job @ Google
        </span>
         <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
          <Edit className="h-4 w-4" />
        </Button>
      </div>

      {/* Center: Sprint Velocity */}
       <div className="w-full md:w-auto hidden md:flex flex-col items-center flex-1 max-w-xs">
            <div className="w-full">
                <div className="flex justify-between items-center text-xs mb-1">
                    <span className="font-semibold text-white">Sprint Velocity</span>
                    <span className="text-slate-400">{sprintVelocity.completed} / {sprintVelocity.total} Tasks</span>
                </div>
                 <Progress value={sprintVelocity.percentage} className="h-2 bg-slate-800 [&>*]:bg-indigo-500" />
            </div>
      </div>

      {/* Right: Navigation */}
      <div className="flex items-center gap-2 bg-slate-800/50 p-1 rounded-lg">
        <Button
          onClick={() => onNavigate('PREV')}
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-400 hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">Previous</span>
        </Button>
        <Button
          onClick={() => onNavigate('TODAY')}
          variant="ghost"
          className="text-xs font-bold uppercase px-3 py-1 h-8 text-slate-400 hover:text-white"
        >
          Today
        </Button>
        <Button
          onClick={() => onNavigate('NEXT')}
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-400 hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
          <span className="sr-only">Next</span>
        </Button>
      </div>
    </div>
  );
};
