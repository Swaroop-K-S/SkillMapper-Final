
'use client';

import { useMemo, useRef } from 'react';
import { studentData } from '@/lib/data';
import { useContainerQuery } from '@/hooks/use-container-query';
import { SkillsComparisonChart } from '@/components/charts/skills-comparison-chart';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from './ui/chart';

const chartData = studentData.skillScores.map((skill) => ({
    name: skill.name,
    current: skill.current,
    required: skill.required,
}));

const chartConfig = {
    current: {
        label: "Current",
        color: "hsl(var(--primary))",
    },
    required: {
        label: "Required",
        color: "hsl(var(--muted-foreground))",
    }
};

export function SkillGapAnalysis() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { width, height } = useContainerQuery(containerRef, 100);

    const renderContent = useMemo(() => {
        if (width === 0) {
            return null;
        }

        // Hybrid State (1.5x width)
        if (width > 500) {
            return (
                <div className='flex w-full h-full p-6'>
                    <div className='w-2/3'>
                        <SkillsComparisonChart data={chartData} />
                    </div>
                    <div className='w-1/3 pl-6 border-l'>
                        <h4 className='text-sm font-semibold mb-4'>Details</h4>
                        <div className='space-y-3 text-xs'>
                            {chartData.map(skill => (
                                <div key={skill.name}>
                                    <div className='flex justify-between'>
                                        <span className='text-muted-foreground'>{skill.name}</span>
                                        <span>{skill.current}/{skill.required}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )
        }

        // Wide Landscape View
        if (width > 400) {
            return <div className='p-6 w-full h-full'><SkillsComparisonChart data={chartData} /></div>;
        }

        // Narrow Portrait View
        return (
            <ChartContainer config={chartConfig} className="w-full h-full p-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        layout="vertical"
                        margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
                    >
                        <CartesianGrid horizontal={false} />
                        <YAxis
                            dataKey="name"
                            type="category"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={10}
                            width={100}
                            tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
                        />
                        <XAxis dataKey="current" type="number" hide />
                        <ChartTooltip
                            cursor={{ fill: 'hsl(var(--muted))' }}
                            content={<ChartTooltipContent />}
                        />
                        <Bar
                            dataKey="current"
                            layout="vertical"
                            fill="var(--color-current)"
                            radius={4}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
        );
    }, [width]);

    return (
        <div ref={containerRef} className="h-full w-full">
            {renderContent}
        </div>
    );
}
