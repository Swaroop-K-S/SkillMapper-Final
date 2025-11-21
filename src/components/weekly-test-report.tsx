
'use client';

import { WeeklyTestReportData } from "@/lib/data";
import { ArrowUp } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useMemo, memo, useRef } from "react";
import { useContainerQuery } from "@/hooks/use-container-query";
import { cn } from "@/lib/utils";

interface WeeklyTestReportProps {
    data: WeeklyTestReportData;
    isEditMode?: boolean;
}

const COLORS = ['hsl(var(--primary))', 'hsl(var(--muted))'];

const WeeklyTestReportComponent = ({ data }: WeeklyTestReportProps) => {
    const { score, grade, change, total } = data;
    const containerRef = useRef<HTMLDivElement>(null);
    const { width } = useContainerQuery(containerRef, 100);

    const chartData = useMemo(() => {
        return [
            { name: 'Score', value: score },
            { name: 'Remaining', value: total - score },
        ];
    }, [score, total]);
    
    const isSmall = width > 0 && width < 200;

    return (
        <div ref={containerRef} className="h-full w-full flex flex-col p-4 relative">
            <div className="absolute inset-0">
                <ResponsiveContainer width="100%" height="100%" debounce={50}>
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius="70%"
                            outerRadius="100%"
                            startAngle={220}
                            endAngle={-40}
                            dataKey="value"
                            stroke="none"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className={cn(index === 0 && "transition-all duration-500")} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className={cn(
                "absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none transition-all duration-300",
                isSmall ? "p-2" : "p-4"
            )}>
                <span className={cn(
                    "font-bold",
                    isSmall ? "text-2xl" : "text-3xl md:text-4xl"
                )}>{score}%</span>
                <span className={cn(
                    "text-muted-foreground",
                     isSmall ? "text-sm" : "text-md md:text-lg"
                )}>{grade}</span>
                <div className={cn(
                    "flex items-center text-green-500 font-semibold mt-1",
                    isSmall ? "text-xs" : "text-xs md:text-sm"
                )}>
                    <ArrowUp className="h-4 w-4 mr-1" /> +{change}%
                </div>
            </div>
        </div>
    );
};

export const WeeklyTestReport = memo(WeeklyTestReportComponent);
