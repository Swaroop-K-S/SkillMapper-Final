
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';

type WeeklyProgressChartProps = {
    data: { day: string; points: number }[];
};

const chartConfig = {
    points: {
        label: "Points",
        color: "hsl(var(--primary))",
    },
} satisfies ChartConfig;

export function WeeklyProgressChart({ data }: WeeklyProgressChartProps) {
    return (
        <ChartContainer config={chartConfig} className="h-[120px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="day"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
                    />
                    <YAxis allowDecimals={false} domain={[0, 'dataMax']} tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                    <Bar dataKey="points" fill="var(--color-points)" radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    )
}
