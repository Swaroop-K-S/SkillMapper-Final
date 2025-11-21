
'use client';

import { useMemo } from 'react';
import { skillTrends } from '@/lib/data';
import { cn } from '@/lib/utils';
import { CardContent } from './ui/card';
import { ArrowDown, ArrowUp, TrendingUp, Minus } from 'lucide-react';
import { Badge } from './ui/badge';
import { Icons } from './icons';

interface MarketPulseWidgetProps {
  isEditMode?: boolean;
  w?: number;
  h?: number;
}

const TrendIcon = ({ change }: { change: number }) => {
    if (change > 0) return <ArrowUp className="h-3 w-3 mr-1 text-green-500" />;
    if (change < 0) return <ArrowDown className="h-3 w-3 mr-1 text-red-500" />;
    return <Minus className="h-3 w-3 mr-1 text-slate-500" />;
}

// Sub-component for w=1, h=1
const TopMoverBadge = () => {
    const topMover = useMemo(() => [...skillTrends].sort((a,b) => Math.abs(b.change) - Math.abs(a.change))[0], []);
    return (
        <div className="h-full flex flex-col items-center justify-center text-center p-2 cursor-pointer" onClick={() => console.log("Open market details modal")}>
            <TrendingUp className="h-6 w-6 text-primary" />
            <p className="font-bold text-lg mt-1">{topMover.name}</p>
            <div className={cn("flex items-center text-sm font-mono",
                topMover.change > 0 && "text-green-500",
                topMover.change < 0 && "text-red-500",
            )}>
                <TrendIcon change={topMover.change} />
                {Math.abs(topMover.change)}%
            </div>
        </div>
    )
}

// Sub-component for w>=2, h=1
const TickerTape = () => {
    const duplicatedSkills = useMemo(() => [...skillTrends, ...skillTrends], []);
    const TickerCard = ({ skill }: { skill: typeof skillTrends[0] }) => {
        const Icon = Icons[skill.name.toLowerCase() as keyof typeof Icons] || TrendingUp;
        return (
            <div className="inline-flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-2 mr-4">
                <Icon className="h-5 w-5" />
                <span className="font-semibold text-sm">{skill.name}</span>
                <div className={cn("flex items-center text-xs font-mono",
                    skill.change > 0 && "text-green-500",
                    skill.change < 0 && "text-red-500",
                )}>
                    <TrendIcon change={skill.change} />
                    {Math.abs(skill.change)}%
                </div>
            </div>
        )
    }

    return (
        <div className="ticker-wrap h-full w-full flex items-center relative">
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-card to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-card to-transparent z-10" />
            <div className="ticker-move">
                {duplicatedSkills.map((skill, index) => (
                    <TickerCard key={`${skill.name}-${index}`} skill={skill} />
                ))}
            </div>
        </div>
    )
}

// Sub-component for h>=2
const MarketLeaderboard = () => (
    <div className="p-4 space-y-3 h-full overflow-y-auto">
        <p className="text-xs text-slate-400 pb-2 border-b border-white/5">
            <span className="font-bold">Market Insights:</span> High demand for TypeScript and Go developers.
        </p>
        {skillTrends.map((skill, index) => (
            <div key={index} className="flex items-center justify-between">
                <span className="font-medium text-sm text-slate-300">{skill.name}</span>
                <Badge className={cn("flex items-center text-xs",
                    skill.change > 0 && "bg-green-500/20 text-green-400 border-green-500/30",
                    skill.change < 0 && "bg-red-500/20 text-red-400 border-red-500/30",
                    skill.change === 0 && "bg-slate-500/20 text-slate-400 border-slate-500/30"
                )}>
                    <TrendIcon change={skill.change} />
                    <span>{Math.abs(skill.change)}% Demand</span>
                </Badge>
            </div>
        ))}
    </div>
);


export function MarketPulseWidget({ isEditMode, w = 6, h = 2 }: MarketPulseWidgetProps) {

    const renderContent = () => {
         if (h >= 2) {
            return <MarketLeaderboard />;
        }
        if (w >= 2 && h === 1) {
            return <TickerTape />;
        }
        if (w === 1 && h === 1) {
            return <TopMoverBadge />;
        }
       
        // Default view
        return <MarketLeaderboard />;
    }

    return (
        <CardContent className="flex-1 p-0 overflow-hidden">
            {renderContent()}
        </CardContent>
    );
}
