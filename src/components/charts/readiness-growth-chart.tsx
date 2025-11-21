
'use client';

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Line } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

type ReadinessGrowthChartProps = {
    data: { month: string; value: number; top10?: number }[];
    showBenchmark?: boolean;
};

const chartConfig = {
  value: {
    label: "Readiness",
    color: "hsl(var(--primary))",
  },
  top10: {
    label: "Top 10%",
    color: "hsl(var(--muted-foreground))",
  }
} satisfies ChartConfig;

export function ReadinessGrowthChart({ data, showBenchmark = false }: ReadinessGrowthChartProps) {
    return (
        <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer>
                <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickMargin={10}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                      domain={[40, 'dataMax + 10']}
                      hide
                    />
                    <ChartTooltip cursor={true} content={<ChartTooltipContent />} />
                    <defs>
                        <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
                        <stop
                            offset="5%"
                            stopColor="var(--color-value)"
                            stopOpacity={0.8}
                        />
                        <stop
                            offset="95%"
                            stopColor="var(--color-value)"
                            stopOpacity={0.1}
                        />
                        </linearGradient>
                    </defs>
                    <Area
                      dataKey="value"
                      type="monotone"
                      fill="url(#fillValue)"
                      stroke="var(--color-value)"
                      strokeWidth={2}
                    />
                    {showBenchmark && (
                      <Line
                        dataKey="top10"
                        type="monotone"
                        stroke="var(--color-top10)"
                        strokeWidth={2}
                        strokeDasharray="3 3"
                        dot={false}
                      />
                    )}
                </AreaChart>
            </ResponsiveContainer>
        </ChartContainer>
    )
}
