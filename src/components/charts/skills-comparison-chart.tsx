
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Legend } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
} from '@/components/ui/chart';

type SkillsComparisonChartProps = {
  data: { name: string; current: number; required: number }[];
};

const chartConfig = {
  current: {
    label: "Current",
    color: "hsl(var(--primary))",
  },
  required: {
    label: "Required",
    color: "hsl(var(--muted))",
  }
} satisfies ChartConfig;

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const requiredValue = payload.find(p => p.dataKey === 'required')?.value;
    const currentValue = payload.find(p => p.dataKey === 'current')?.value;
    return (
      <div className="relative rounded-md bg-black/70 backdrop-blur-sm p-2 shadow-lg text-white text-xs">
        <span>{label}: {currentValue}/{requiredValue}</span>
        <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-black/70"></div>
      </div>
    );
  }

  return null;
};


export function SkillsComparisonChart({ data }: SkillsComparisonChartProps) {
    return (
        <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer>
                <BarChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="name"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
                    />
                    <YAxis allowDecimals={false} tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }} />
                    <ChartTooltip cursor={true} content={<CustomTooltip />} />
                    <Legend verticalAlign="top" />
                    <Bar dataKey="required" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="current" fill="var(--color-current)" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    )
}
