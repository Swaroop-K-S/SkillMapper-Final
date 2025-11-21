
'use client';

import {
  Radar,
  RadarChart,
  PolarGrid,
  Legend,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

type SkillsRadarChartProps = {
  data: {
    subject: string;
    A: number;
    B: number;
    fullMark: number;
  }[];
};

const chartConfig = {
    A: {
        label: "Current",
        color: "#8b5cf6", // purple-500
    },
    B: {
        label: "Required",
        color: "hsl(var(--muted-foreground))",
    }
};

export function SkillsRadarChart({ data }: SkillsRadarChartProps) {
  return (
    <ChartContainer config={chartConfig} className="h-[400px] w-full">
        <ResponsiveContainer>
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid gridType="circle" stroke="hsl(var(--border))" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
             <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Radar
                name="Current"
                dataKey="A"
                stroke={chartConfig.A.color}
                fill={chartConfig.A.color}
                fillOpacity={0.6}
            />
            <Radar
                name="Required"
                dataKey="B"
                stroke="var(--color-B)"
                fill="var(--color-B)"
                fillOpacity={0.4}
                className="hidden"
            />
            <Legend />
        </RadarChart>
        </ResponsiveContainer>
    </ChartContainer>
  );
}
