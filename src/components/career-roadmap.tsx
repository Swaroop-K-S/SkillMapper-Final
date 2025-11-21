
'use client';

import { RoadmapStation } from '@/lib/data';
import { Icons } from './icons';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import Image from 'next/image';
import { Shield } from 'lucide-react';
import { Button } from './ui/button';

const Station = ({ station, isLast }: { station: RoadmapStation, isLast: boolean }) => {
  const { status, semester, phase, description, badges, company, type, title, unlockCondition } = station;
  const isCompleted = status === 'completed';
  const isActive = status === 'active';
  const isLocked = status === 'locked';

  const getLineClass = () => {
    if (isCompleted) return 'bg-green-500';
    if (isActive) return 'bg-gradient-to-b from-green-500 to-blue-500';
    return 'bg-border';
  };
  
  const getDottedLineClass = () => {
      if (isActive) return 'border-blue-500';
      return 'border-border';
  }

  const getCompanyLogo = () => {
    switch (company) {
        case 'Google': return '/logos/google.svg';
        case 'YC': return '/logos/yc.svg';
        case 'TCS': return '/logos/tcs.svg';
        default: return null;
    }
  }

  const isRegularStation = type === 'station';

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-x-8">
        {/* LEFT COLUMN */}
        <div id={isActive ? 'active-station' : ''} className={cn(
            'pt-1',
            isRegularStation && (semester === 'Sem 1' || semester === 'Sem 3' || semester === 'Sem 5' || semester === 'Sem 7') ? 'text-right' : 'hidden',
            !isRegularStation && 'text-right'
        )}>
            {isRegularStation ? <CardContent station={station} /> : <BossBattleContent station={station} />}
        </div>

        {/* CENTER COLUMN (TIMELINE) */}
        <div className="flex flex-col items-center h-full">
            {/* Top line segment */}
            <div className={cn('w-1.5 h-12', getLineClass())} />

            {/* Station Circle / Icon */}
            {isRegularStation ? (
                <div className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm ring-4 ring-background z-10',
                    isCompleted && 'bg-green-500 text-white',
                    isActive && 'bg-blue-500 text-white animate-pulse',
                    isLocked && 'bg-muted border-2 border-dashed border-border'
                )}>
                    {isLast && company ? (
                        <Image src={getCompanyLogo()!} alt={company} width={28} height={28} className="p-1" />
                    ) : (
                        semester?.split(' ')[1]
                    )}
                </div>
            ) : (
                 <div className={cn(
                    'w-16 h-16 flex items-center justify-center ring-4 ring-background z-10 rounded-2xl',
                     isCompleted && 'bg-green-500 text-white',
                     !isCompleted && 'bg-amber-500 text-white',
                     isLocked && 'bg-muted border-2 border-dashed border-border text-muted-foreground'
                 )}>
                    <Shield className="w-8 h-8" />
                </div>
            )}


            {/* Bottom line segment */}
            {!isLast && <div className={cn('w-1.5 h-full min-h-32', (isLocked && isRegularStation) ? `border-l-4 ${getDottedLineClass()} border-dashed` : getLineClass() )} />}
        </div>
        
        {/* RIGHT COLUMN */}
        <div className={cn(
            'pt-1',
            isRegularStation && (semester === 'Sem 2' || semester === 'Sem 4' || semester === 'Sem 6' || semester === 'Sem 8') ? '' : 'hidden'
        )}>
            <CardContent station={station} />
        </div>
    </div>
  );
};

const CardContent = ({station}: {station: RoadmapStation}) => {
    const { phase, description, badges, status } = station;
    return (
        <div className={cn("p-6 rounded-xl border bg-card text-card-foreground shadow-sm", status === 'locked' && 'opacity-50')}>
            <Badge variant={status === 'active' ? 'default' : 'secondary'} className="mb-2">{phase}</Badge>
            <p className="text-muted-foreground">{description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
                {badges?.map(badge => {
                    const Icon = Icons[badge.icon as keyof typeof Icons] || Icons['react'];
                    return (
                         <TooltipProvider key={badge.name}>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="p-2 bg-muted rounded-md">
                                        <Icon className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{badge.name}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    )
                })}
            </div>
        </div>
    )
}

const BossBattleContent = ({ station }: { station: RoadmapStation }) => {
    const { title, status, unlockCondition } = station;
    const isLocked = status === 'locked';

    return (
        <div className={cn("p-6 rounded-xl border bg-card text-card-foreground shadow-sm", isLocked && 'opacity-50')}>
            <h3 className="font-bold text-lg">{title}</h3>
            {isLocked ? (
                <p className="text-amber-500 text-sm mt-2">{unlockCondition}</p>
            ) : (
                <Button className="mt-4 w-full">Start Assessment</Button>
            )}
        </div>
    )
}


export function CareerRoadmap({ roadmapData }: { roadmapData: RoadmapStation[] }) {
  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {roadmapData.map((station, index) => (
        <Station key={station.title + index} station={station} isLast={index === roadmapData.length - 1} />
      ))}
    </div>
  );
}
