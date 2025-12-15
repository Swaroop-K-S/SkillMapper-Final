
'use client';

import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';

type SparklineChartProps = {
    data: { value: number }[];
};

const chartConfig = {
    value: {
        label: "Value",
        color: "hsl(var(--primary))",
    },
}

export function SparklineChart({ data }: SparklineChartProps) {
    return (
        <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 1, right: 1, left: 1, bottom: 1 }}>
                    <ChartTooltip cursor={true} content={<ChartTooltipContent indicator="dot" />} />
                    <defs>
                        <linearGradient id="fillSparkline" x1="0" y1="0" x2="0" y2="1">
                            <stop
                                offset="5%"
                                stopColor="var(--color-value)"
                                stopOpacity={0.4}
                            />
                            <stop
                                offset="95%"
                                stopColor="var(--color-value)"
                                stopOpacity={0.05}
                            />
                        </linearGradient>
                    </defs>
                    <Area
                        dataKey="value"
                        type="natural"
                        fill="url(#fillSparkline)"
                        stroke="var(--color-value)"
                        strokeWidth={2}
                        dot={false}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </ChartContainer>
    )
}

