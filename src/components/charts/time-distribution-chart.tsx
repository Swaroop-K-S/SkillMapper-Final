
'use client';

import { Pie, PieChart, ResponsiveContainer, Cell, Legend } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

type TimeDistributionChartProps = {
  data: { name: string; value: number; color: string }[];
};

const chartConfig = {
  value: {
    label: 'Time',
  },
} satisfies ChartConfig;

export function TimeDistributionChart({ data }: TimeDistributionChartProps) {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={60}
            innerRadius={40}
            strokeWidth={5}
          >
            {data.map((entry) => (
              <Cell key={`cell-${entry.name}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend
            content={({ payload }) => {
              return (
                <ul className="grid gap-1.5 mt-4">
                  {payload?.map((entry, index) => (
                    <li
                      key={`item-${index}`}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor: entry.color,
                        }}
                      />
                      <span>{entry.payload.name}</span>
                      <span className="ml-auto text-muted-foreground">{entry.payload.value}%</span>
                    </li>
                  ))}
                </ul>
              )
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
