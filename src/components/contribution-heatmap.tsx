
'use client'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { Contribution } from '@/lib/data'
import { format, startOfWeek, addDays, getDay } from 'date-fns'

interface ContributionHeatmapProps {
  data: Contribution[]
}

const getIntensityColor = (count: number, maxCount: number) => {
  if (count === 0) return 'bg-muted/50';
  const intensity = count / maxCount;
  if (intensity < 0.25) return 'bg-purple-300/50';
  if (intensity < 0.5) return 'bg-purple-500/50';
  if (intensity < 0.75) return 'bg-purple-700/50';
  return 'bg-purple-900/50';
};

export function ContributionHeatmap({ data }: ContributionHeatmapProps) {
  const today = new Date();
  const yearAgo = addDays(today, -365);
  const startDate = startOfWeek(yearAgo);

  const days = Array.from({ length: 371 }, (_, i) => addDays(startDate, i));

  const maxCount = Math.max(...data.map(d => d.count), 1);
  
  const monthLabels = Array.from({ length: 12 }, (_, i) => {
    const monthDate = new Date(yearAgo.getFullYear() + (i > today.getMonth() ? 0 : 1), (yearAgo.getMonth() + i + 1) % 12, 1);
    return { name: format(monthDate, 'MMM'), month: monthDate.getMonth() };
  }).filter((m, i, arr) => arr.findIndex(el => el.month === m.month) === i);

  return (
    <div className="flex flex-col gap-2 p-2">
       <div className="grid grid-cols-[repeat(53,minmax(0,1fr))] gap-1 self-start">
         {/* Placeholder for day labels (Mon, Wed, Fri) */}
         <div className="row-start-2 text-xs text-muted-foreground">M</div>
         <div className="row-start-4 text-xs text-muted-foreground">W</div>
         <div className="row-start-6 text-xs text-muted-foreground">F</div>

         {days.map((day, index) => {
            const weekIndex = Math.floor(index / 7);
            const dayOfWeek = getDay(day);

            const activity = data.find(d => d.date === format(day, 'yyyy-MM-dd'));
            const count = activity?.count || 0;

            return (
              <div 
                key={day.toString()}
                className="col-start-auto"
                style={{ gridColumnStart: weekIndex + 2, gridRowStart: dayOfWeek + 1 }}
              >
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className={cn('aspect-square rounded-sm w-full', getIntensityColor(count, maxCount))} />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-xs">
                          {count} contributions on {format(day, 'MMM d, yyyy')}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
              </div>
            )
         })}
      </div>
       <div className="flex justify-end items-center gap-2 text-xs text-muted-foreground mt-2">
        <span>Less</span>
        <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-muted/50" />
            <div className="w-3 h-3 rounded-sm bg-purple-300/50" />
            <div className="w-3 h-3 rounded-sm bg-purple-500/50" />
            <div className="w-3 h-3 rounded-sm bg-purple-700/50" />
            <div className="w-3 h-3 rounded-sm bg-purple-900/50" />
        </div>
        <span>More</span>
      </div>
    </div>
  )
}
