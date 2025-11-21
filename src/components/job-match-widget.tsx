
'use client';

import { useMemo, useRef } from 'react';
import { useContainerQuery } from '@/hooks/use-container-query';
import { jobMatches } from '@/lib/data';
import { cn } from '@/lib/utils';
import { CardHeader, CardTitle, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase } from 'lucide-react';

interface JobMatchWidgetProps {
  isEditMode?: boolean;
}

export function JobMatchWidget({ isEditMode }: JobMatchWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width } = useContainerQuery(containerRef, 100);

  const renderContent = useMemo(() => {
    if (width === 0) return null;

    // Wide state
    if (width > 500) {
      return (
        <div className="flex h-full w-full items-center justify-around gap-4 p-4">
          {jobMatches.slice(0, 3).map((job) => {
            const logo = PlaceHolderImages.find(p => p.id === job.logoId);
            return (
              <div key={job.id} className="flex h-full flex-col items-center justify-center text-center p-4 rounded-lg bg-muted/50 w-1/3">
                {logo && <Image src={logo.imageUrl} alt={job.company} width={40} height={40} className="rounded-full mb-2" data-ai-hint={logo.imageHint} />}
                <p className="font-semibold text-sm">{job.title}</p>
                <p className="text-xs text-muted-foreground">{job.company}</p>
                <Badge variant="secondary" className="mt-2 text-primary">{job.match}% Match</Badge>
              </div>
            );
          })}
        </div>
      );
    }
    
    // Default (Square) state
    const topJob = jobMatches[0];
    const logo = PlaceHolderImages.find(p => p.id === topJob.logoId);
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
         {logo && <Image src={logo.imageUrl} alt={topJob.company} width={64} height={64} className="rounded-full mb-3" data-ai-hint={logo.imageHint} />}
        <h3 className="font-semibold">{topJob.title}</h3>
        <p className="text-sm text-muted-foreground">{topJob.company}</p>
        <Badge variant="outline" className="my-3 text-lg text-primary border-primary/50">{topJob.match}% Match</Badge>
        <Button className="w-full">Apply Now</Button>
      </div>
    );
  }, [width]);

  return (
    <>
      <CardHeader className={cn(isEditMode && 'drag-handle cursor-move')}>
        <CardTitle className="flex items-center gap-2">
            <Briefcase />
            Job Match
        </CardTitle>
      </CardHeader>
      <CardContent ref={containerRef} className="flex-1 p-0">
        {renderContent}
      </CardContent>
    </>
  );
}
