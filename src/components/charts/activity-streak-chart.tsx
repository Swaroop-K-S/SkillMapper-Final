
'use client'

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { useIsMobile } from '@/hooks/use-mobile'
import { Flame, TrendingUp } from 'lucide-react'
import { useContainerQuery } from '@/hooks/use-container-query'
import { useRef } from 'react'

interface ActivityStreakChartProps {
  data: { date: string; count: number }[]
  className?: string
}

const getIntensityColor = (count: number, maxCount: number) => {
  if (count === 0) return 'bg-muted';
  const intensity = count / maxCount;
  if (intensity < 0.25) return 'bg-primary/20';
  if (intensity < 0.5) return 'bg-primary/40';
  if (intensity < 0.75) return 'bg-primary/60';
  return 'bg-primary/80';
};

const calculateStreak = (data: { date: string; count: number }[]) => {
  if (data.length === 0) return { total: 0, longest: 0 };
  
  const total = data.reduce((acc, d) => acc + d.count, 0);

  const dates = data.map(d => new Date(d.date)).sort((a, b) => a.getTime() - b.getTime());
  
  let longest = 0;
  let current = 0;

  if (dates.length > 0) {
    longest = 1;
    current = 1;
  }

  for (let i = 1; i < dates.length; i++) {
    const diff = (dates[i].getTime() - dates[i-1].getTime()) / (1000 * 3600 * 24);
    if (diff === 1) {
      current++;
    } else {
      current = 1;
    }
    if (current > longest) {
      longest = current;
    }
  }

  const currentStreakStart = new Date();
  currentStreakStart.setDate(currentStreakStart.getDate() - current + 1);

  return { total, longest, currentStreak: current };
}


export function ActivityStreakChart({
  data,
  className,
}: ActivityStreakChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width } = useContainerQuery(containerRef);
  const today = new Date()
  
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 150); // Show ~5 months

  const days = [];
  let day = startDate;
  while (day <= endDate) {
    days.push(new Date(day));
    day.setDate(day.getDate() + 1);
  }

  const maxCount = Math.max(...data.map(d => d.count), 1);

  const months = Array.from({ length: 5 }, (_, i) => {
    const d = new Date()
    d.setMonth(today.getMonth() - 4 + i)
    return d
  })
  
  const { currentStreak } = calculateStreak(data);
  
  // "Micro" State
  if (width > 0 && width < 150) {
     return (
       <div ref={containerRef} className={cn("flex flex-col items-center justify-center h-full text-center p-2", className)}>
         <Flame className="h-8 w-8 text-orange-500" />
         <span className="text-2xl font-bold mt-1">{currentStreak}</span>
       </div>
    )
  }

  // Mobile / Small State
  if (width < 300) {
    const { total, longest } = calculateStreak(data);
    return (
       <div ref={containerRef} className={cn("flex justify-around items-center h-full p-4", className)}>
         <div className="text-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-2">
                <TrendingUp className="h-6 w-6" />
            </div>
            <p className="text-2xl font-bold">{total}</p>
            <p className="text-sm text-muted-foreground">Total</p>
         </div>
          <div className="text-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-orange-500/10 text-orange-500 mb-2">
                <Flame className="h-6 w-6" />
            </div>
            <p className="text-2xl font-bold">{longest}</p>
            <p className="text-sm text-muted-foreground">Longest</p>
         </div>
       </div>
    )
  }

  // Default / Wide State
  return (
    <div ref={containerRef} className={cn('flex flex-col gap-3', className)}>
      <div className="flex justify-around text-xs text-muted-foreground">
        {months.map(m => <div key={m.getMonth()}>{format(m, 'MMM')}</div>)}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(12px,1fr))] grid-flow-col grid-rows-7 gap-1">
        {days.map(date => {
            const activity = data.find((d) =>
                new Date(d.date).toDateString() === date.toDateString()
            );
            const count = activity?.count || 0
            return (
                <TooltipProvider key={date.toString()}>
                <Tooltip>
                    <TooltipTrigger asChild>
                    <div
                        className={cn('aspect-square w-3 h-3 rounded-sm', getIntensityColor(count, maxCount))}
                    />
                    </TooltipTrigger>
                    <TooltipContent>
                    <p>
                        {count} contributions on{' '}
                        {format(date, 'MMM d, yyyy')}
                    </p>
                    </TooltipContent>
                </Tooltip>
                </TooltipProvider>
            )
        })}
      </div>
      <div className="flex justify-between items-center text-xs text-muted-foreground">
        <span>Less</span>
        <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-muted" />
            <div className="w-3 h-3 rounded-sm bg-primary/20" />
            <div className="w-3 h-3 rounded-sm bg-primary/40" />
            <div className="w-3 h-3 rounded-sm bg-primary/60" />
            <div className="w-3 h-3 rounded-sm bg-primary/80" />
        </div>
        <span>More</span>
      </div>
    </div>
  )
}
