
'use client';

import { useMemo, useRef } from 'react';
import { cn } from '@/lib/utils';
import { CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check, Plus, Shield, ExternalLink } from 'lucide-react';
import { Pie, PieChart, Cell, ResponsiveContainer } from 'recharts';
import Link from 'next/link';
import { WeeklyTestReportData, studentData } from '@/lib/data';
import { BulletChart } from './charts/bullet-chart';

interface JobReadinessWidgetProps {
  data: WeeklyTestReportData;
  w?: number;
  h?: number;
  isEditMode?: boolean;
}

const CompactBadge = ({ score }: { score: number }) => {
  const chartData = useMemo(() => ([
    { name: 'Score', value: score },
    { name: 'Remaining', value: 100 - score },
  ]), [score]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <ResponsiveContainer width="80%" height="80%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius="70%"
            outerRadius="100%"
            startAngle={90}
            endAngle={450}
            dataKey="value"
            stroke="none"
          >
            <Cell fill="hsl(var(--primary))" />
            <Cell fill="hsl(var(--muted))" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xl font-bold">{score}%</span>
        <span className="text-xs text-muted-foreground -mt-1">Match</span>
      </div>
    </div>
  );
};

const WideBenchmark = ({ score }: { score: number }) => {
  return (
    <div className="flex items-center justify-between w-full h-full px-4 gap-4">
        <div className="text-center">
            <p className="text-2xl font-bold">{score}%</p>
            <p className="text-xs text-muted-foreground">Readiness</p>
        </div>
        <div className="flex-1">
            <BulletChart value={score} goal={75} maxValue={100} />
        </div>
        <div className="text-right">
            <p className="text-sm font-semibold">Cohort Avg: 75%</p>
            <p className="text-xs text-green-400">Top 20%</p>
        </div>
    </div>
  )
}

const TallActionList = () => {
    const skillGaps = studentData.skillScores.filter(s => s.current < s.required).slice(0, 3);
    return (
        <div className="p-4 h-full flex flex-col">
            <h4 className="text-sm font-semibold mb-2">Top Skill Gaps</h4>
            <ul className="space-y-2 flex-1">
                {skillGaps.map(skill => (
                    <li key={skill.name} className="flex items-center justify-between text-sm p-2 rounded-md bg-muted/50">
                        <span>{skill.name}</span>
                        <Button size="icon" variant="ghost" className="h-6 w-6">
                            <Plus className="h-4 w-4" />
                        </Button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const FullWarRoom = ({ score }: { score: number }) => {
    const chartData = useMemo(() => ([
        { name: 'Score', value: score },
        { name: 'Remaining', value: 100 - score },
    ]), [score]);
    const skillGaps = studentData.skillScores.filter(s => s.current < s.required).slice(0, 4);

    return (
        <div className="grid grid-cols-2 h-full">
            <div className="flex flex-col items-center justify-center p-4 border-r">
                <div className="relative h-32 w-32">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                        <Pie data={chartData} cx="50%" cy="50%" innerRadius="75%" outerRadius="100%" startAngle={90} endAngle={450} dataKey="value" stroke="none">
                            <Cell fill="hsl(var(--primary))" />
                            <Cell fill="hsl(var(--muted))" />
                        </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold">{score}%</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col p-4">
                <h4 className="text-sm font-semibold mb-2">Focus Areas</h4>
                <ul className="space-y-2 flex-1">
                    {skillGaps.map(skill => (
                        <li key={skill.name} className="flex items-center justify-between text-sm">
                            <span>{skill.name}</span>
                            <Button variant="link" size="sm" asChild>
                                <Link href="/courses">
                                    Learn <ExternalLink className="h-3 w-3 ml-1" />
                                </Link>
                            </Button>
                        </li>
                    ))}
                </ul>
                <div className="text-xs text-center text-muted-foreground bg-muted p-2 rounded-md">
                   <p><span className="font-bold">Market Tip:</span> System Design skills are up 12% in demand this quarter.</p>
                </div>
            </div>
        </div>
    )
}


export function JobReadinessWidget({ data, w = 2, h = 2, isEditMode }: JobReadinessWidgetProps) {

  const renderContent = () => {
    if (w === 1 && h === 1) {
      return <CompactBadge score={data.score} />;
    }
    if (w >= 2 && h === 1) {
      return <WideBenchmark score={data.score} />;
    }
    if (w === 1 && h >= 2) {
      return <TallActionList />;
    }
    // Default to FullWarRoom for w>=2, h>=2
    return <FullWarRoom score={data.score} />;
  };

  return (
    <>
      <CardHeader className={cn("drag-handle", isEditMode && 'cursor-move')}>
        <CardTitle className="flex items-center gap-2">
            <Shield />
            <span>Job Readiness</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        {renderContent()}
      </CardContent>
    </>
  );
}
