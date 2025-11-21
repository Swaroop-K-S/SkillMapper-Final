
'use client';

import { useMemo, useRef } from 'react';
import { useContainerQuery } from '@/hooks/use-container-query';
import { cn } from '@/lib/utils';
import { CardHeader, CardTitle, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Briefcase, ExternalLink } from 'lucide-react';
import { Pie, PieChart, Cell, ResponsiveContainer } from 'recharts';
import Link from 'next/link';

interface DreamCompanyWidgetProps {
  isEditMode?: boolean;
}

const probability = 62;
const topBlocker = 'System Design';
const targetCompany = 'Google';

export function DreamCompanyWidget({ isEditMode }: DreamCompanyWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width } = useContainerQuery(containerRef, 100);

  const { color, statusText } = useMemo(() => {
    if (probability <= 40) {
      return { color: 'hsl(var(--destructive))', statusText: 'Long Shot' };
    }
    if (probability <= 70) {
      return { color: 'hsl(24 9.8% 10%)', statusText: 'Possible' }; // amber-500 equivalent in dark theme
    }
    return { color: 'hsl(142.1 76.2% 36.3%)', statusText: 'Strong Candidate' }; // green-600
  }, [probability]);

  const chartData = useMemo(() => {
    return [
      { name: 'Probability', value: probability },
      { name: 'Remaining', value: 100 - probability },
    ];
  }, [probability]);

  const renderContent = useMemo(() => {
    if (width === 0) return null;

    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="relative h-48 w-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius="80%"
                outerRadius="100%"
                startAngle={90}
                endAngle={450}
                dataKey="value"
                stroke="none"
              >
                <Cell fill={color} />
                <Cell fill="hsl(var(--muted))" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold tracking-tighter">
              {probability}%
            </span>
            <span className="text-sm font-medium" style={{ color }}>
              {statusText}
            </span>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-muted-foreground">Top Blocker:</p>
          <Button variant="link" asChild>
            <Link href="/courses">
              {topBlocker}
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    );
  }, [width, color, statusText, chartData]);

  return (
    <>
      <CardHeader className={cn(isEditMode && 'drag-handle cursor-move')}>
        <CardTitle className="flex items-center gap-2">
          <Briefcase />
          <span>Target: {targetCompany}</span>
        </CardTitle>
      </CardHeader>
      <CardContent ref={containerRef} className="flex-1 p-0">
        {renderContent}
      </CardContent>
    </>
  );
}
