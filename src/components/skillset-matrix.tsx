
'use client';

import { studentData } from "@/lib/data";
import { useContainerQuery } from "@/hooks/use-container-query";
import { useRef } from "react";
import { Progress } from "./ui/progress";

interface SkillsetMatrixProps {
  skills: typeof studentData.skillScores;
}

const SkillBar = ({ name, dayOne, current }: { name: string, dayOne: number, current: number }) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">{name}</span>
                <span className="text-sm font-bold">{current}%</span>
            </div>
            <div className="relative h-2 w-full rounded-full bg-muted overflow-hidden">
                <div 
                    className="absolute top-0 left-0 h-full bg-gray-400 dark:bg-gray-600 rounded-full" 
                    style={{ width: `${dayOne}%`}} 
                    title={`Day 1: ${dayOne}%`}
                />
                <div 
                    className="absolute top-0 left-0 h-full bg-primary rounded-full" 
                    style={{ width: `${current}%`}}
                    title={`Current: ${current}%`}
                />
            </div>
        </div>
    )
}

export function SkillsetMatrix({ skills }: SkillsetMatrixProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width } = useContainerQuery(containerRef);
  const topSkills = [...skills].sort((a, b) => b.current - a.current).slice(0, 5);

  const isTall = width > 0 && width < 250;

  if (isTall) {
    return (
        <div ref={containerRef} className="space-y-4">
            {topSkills.map((skill) => (
                <div key={skill.name}>
                    <div className="flex justify-between items-baseline mb-1">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.current}%</span>
                    </div>
                    <Progress value={skill.current} className="h-1" />
                </div>
            ))}
        </div>
    )
  }

  return (
    <div ref={containerRef} className="space-y-6">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-gray-400 dark:bg-gray-600" />
              <span>Day 1</span>
          </div>
          <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span>Current</span>
          </div>
      </div>
      <div className="space-y-4">
        {topSkills.map((skill) => (
          <SkillBar key={skill.name} name={skill.name} dayOne={skill.dayOne} current={skill.current} />
        ))}
      </div>
    </div>
  );
}
