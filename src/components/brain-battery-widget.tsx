
'use client';

import { cn } from '@/lib/utils';
import { Battery, Zap } from 'lucide-react';
import { useMemo } from 'react';

interface BrainBatteryWidgetProps {
  currentLevel: number; // 0-100
}

export function BrainBatteryWidget({ currentLevel }: BrainBatteryWidgetProps) {
  const { colorClass, statusText, recommendation } = useMemo(() => {
    if (currentLevel > 70) {
      return {
        colorClass: 'bg-green-500',
        statusText: 'High Energy',
        recommendation: 'Time for deep work and complex problem-solving.',
      };
    }
    if (currentLevel > 30) {
      return {
        colorClass: 'bg-yellow-500',
        statusText: 'Moderate Energy',
        recommendation: 'Good for reviews, planning, or routine tasks.',
      };
    }
    return {
      colorClass: 'bg-red-500',
      statusText: 'Energy Low',
      recommendation: 'Recommendation: Take a 15-minute break.',
    };
  }, [currentLevel]);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      {/* Battery Icon */}
      <div className="relative w-48 h-24 border-4 border-slate-600 rounded-2xl p-2 flex items-center">
        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-3 h-8 bg-slate-600 rounded-r-md" />
        <div className="w-full h-full bg-slate-800 rounded-lg overflow-hidden">
          {/* Liquid Fill */}
          <div
            className={cn('h-full w-full rounded-lg transition-all duration-500', colorClass)}
            style={{ width: `${currentLevel}%` }}
          >
             {/* Wave Animation */}
             <div className="relative w-full h-full overflow-hidden">
                <div 
                    className="absolute -bottom-4 w-[200%] h-8 bg-black/10 rounded-[45%] animate-wave"
                />
                 <div 
                    className="absolute -bottom-4 w-[200%] h-8 bg-black/10 rounded-[40%] animate-wave"
                    style={{ animationDelay: '-1.5s', animationDuration: '4s' }}
                />
            </div>
          </div>
        </div>
      </div>
      {/* Status Text */}
      <div className="mt-4">
        <div className="flex items-center justify-center gap-2">
            <p className="text-2xl font-bold">{currentLevel}%</p>
        </div>
        <p className="text-sm font-semibold mt-1">{statusText}</p>
        <p className="text-xs text-muted-foreground mt-1">{recommendation}</p>
      </div>
    </div>
  );
}
