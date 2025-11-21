
'use client';

import React from 'react';
import { BarChart, List, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WidgetThumbnailProps {
  title: string;
  icon: React.ElementType;
  previewType: 'chart' | 'list' | 'stat' | 'map' | 'matrix' | 'special';
}

const ChartPreview = () => (
    <svg width="60" height="40" viewBox="0 0 60 40" className="opacity-50">
        <rect x="5" y="20" width="8" height="15" fill="hsl(var(--primary))" rx="2" />
        <rect x="18" y="10" width="8" height="25" fill="hsl(var(--primary))" rx="2" />
        <rect x="31" y="25" width="8" height="10" fill="hsl(var(--primary))" rx="2" />
        <rect x="44" y="15" width="8" height="20" fill="hsl(var(--primary))" rx="2" />
    </svg>
);

const ListPreview = () => (
  <div className="w-full px-2 space-y-2">
    <div className="h-2 w-full bg-muted rounded-full" />
    <div className="h-2 w-3/4 bg-muted rounded-full" />
    <div className="h-2 w-full bg-muted rounded-full" />
  </div>
);

const StatPreview = () => (
    <div className="text-3xl font-bold text-muted">85%</div>
);

const MapPreview = () => (
    <div className="grid grid-cols-6 gap-1 p-2">
        {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className={cn(
                'h-2 w-2 rounded-sm',
                [2, 3, 8, 10, 15].includes(i) ? 'bg-primary/80' : 'bg-muted/50'
            )} />
        ))}
    </div>
);

const MatrixPreview = () => (
    <div className="w-full px-2 space-y-2">
        <div className="h-2 w-full bg-muted rounded-full relative">
            <div className="absolute h-2 w-3/4 bg-primary rounded-full" />
        </div>
        <div className="h-2 w-full bg-muted rounded-full relative">
            <div className="absolute h-2 w-1/2 bg-primary rounded-full" />
        </div>
         <div className="h-2 w-full bg-muted rounded-full relative">
            <div className="absolute h-2 w-2/3 bg-primary rounded-full" />
        </div>
    </div>
);

const SpecialPreview = () => (
    <div className="text-3xl font-bold text-muted flex items-center">
        <TrendingUp className="h-8 w-8" />
    </div>
)


export const WidgetThumbnail = React.forwardRef<HTMLDivElement, WidgetThumbnailProps>(
  ({ title, icon: Icon, previewType, ...props }, ref) => {

    const renderPreview = () => {
        switch (previewType) {
            case 'chart': return <ChartPreview />;
            case 'list': return <ListPreview />;
            case 'stat': return <StatPreview />;
            case 'map': return <MapPreview />;
            case 'matrix': return <MatrixPreview />;
            case 'special': return <SpecialPreview />;
            default: return null;
        }
    };

    return (
      <div
        ref={ref}
        className="w-full h-24 p-2 rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col items-start justify-between hover:border-primary"
        {...props}
      >
        <div className="flex items-center gap-2 text-xs font-medium">
          <Icon className="h-4 w-4" />
          <span>{title}</span>
        </div>
        <div className="w-full h-full flex items-center justify-center">
            {renderPreview()}
        </div>
      </div>
    );
  }
);
WidgetThumbnail.displayName = 'WidgetThumbnail';
