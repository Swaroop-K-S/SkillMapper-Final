
'use client';

import { JourneyMilestone } from '@/lib/data';
import { Check, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CardContent, CardHeader, CardTitle } from './ui/card';
import { Route } from 'lucide-react';

interface JourneyTimelineProps {
  data: JourneyMilestone[];
  isEditMode?: boolean;
}

export function JourneyTimeline({ data, isEditMode }: JourneyTimelineProps) {
  return (
    <>
      <CardHeader className={cn('drag-handle', isEditMode && 'cursor-move')}>
        <CardTitle className="flex items-center gap-2">
          <Route className="h-5 w-5" />
          <span>Journey Timeline</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="h-full flex-1 flex flex-col p-0">
        <ScrollArea className="h-full flex-1 overflow-y-auto min-h-0 pr-2">
          <div className="relative p-4">
            {data.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 mb-8 last:mb-0"
              >
                <div className="relative flex flex-col items-center">
                  {index !== 0 && (
                    <div
                      className={cn(
                        'absolute top-0 left-1/2 w-0.5 h-full -translate-y-full -z-10',
                        item.isFuture
                          ? 'border-l-2 border-dashed border-border'
                          : 'bg-primary'
                      )}
                      style={{
                        backgroundColor:
                          !item.isFuture && item.type === 'setback'
                            ? 'hsl(var(--destructive))'
                            : undefined,
                      }}
                    />
                  )}
                  <div
                    className={cn(
                      'h-8 w-8 rounded-full flex items-center justify-center ring-4 ring-background z-10',
                      !item.isFuture &&
                        item.type === 'achievement' &&
                        'bg-green-500 text-white',
                      !item.isFuture &&
                        item.type === 'setback' &&
                        'bg-destructive text-destructive-foreground',
                      item.status === 'current' && 'bg-primary relative',
                      item.isFuture && 'border-2 border-border bg-background'
                    )}
                  >
                    {!item.isFuture && item.type === 'achievement' && (
                      <Check className="h-5 w-5" />
                    )}
                    {!item.isFuture && item.type === 'setback' && (
                      <ShieldAlert className="h-5 w-5" />
                    )}
                    {item.status === 'current' && (
                      <div className="h-3 w-3 rounded-full bg-blue-200" />
                    )}
                  </div>
                </div>
                <div
                  className={cn(
                    'flex-1 pt-1',
                    item.isFuture && 'opacity-50'
                  )}
                >
                  <div className="flex justify-between items-baseline">
                    <p className="font-semibold text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.date}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </>
  );
}
