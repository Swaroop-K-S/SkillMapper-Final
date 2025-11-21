
'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { studentData } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { SkillsetMatrix } from '@/components/skillset-matrix';
import { SkillsRadarChart } from '@/components/charts/skills-radar-chart';
import { SkillsetGraph } from '@/components/skillset-graph';


export default function MySkillsPage() {
  const chartData = studentData.skillScores.map(skill => ({
    subject: skill.name,
    A: skill.current,
    B: skill.required,
    fullMark: 100,
  }));

  const technicalSkills = studentData.skillScores.filter(s => s.category === 'technical');
  const nonTechnicalSkills = studentData.skillScores.filter(s => s.category === 'non-technical');
  const softSkills = studentData.skillScores.filter(s => s.category === 'soft');

  return (
    <div className="flex-1 space-y-4 p-4 md:p-6 pt-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/student">Dashboard</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>My Skills</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl font-bold tracking-tight font-headline">
              My Skills
            </h1>
          </div>
        </div>
        <UserNav />
      </div>
       <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 grid gap-4">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Skill Proficiency Radar</CardTitle>
                    <CardDescription>A complete overview of your skills compared to job requirements.</CardDescription>
                </CardHeader>
                <CardContent>
                    <SkillsRadarChart data={chartData} />
                </CardContent>
            </Card>
            <div className="grid md:grid-cols-2 gap-4">
                 <Card>
                    <CardHeader>
                        <CardTitle>Technical Skills</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {technicalSkills.map((skill) => (
                            <div key={skill.name} className="p-4 border rounded-lg space-y-2">
                                <div className="flex justify-between items-baseline">
                                    <span className="font-medium">{skill.name}</span>
                                    <span className="text-sm text-muted-foreground">{skill.current}%</span>
                                </div>
                                <Progress value={skill.current} />
                            </div>
                        ))}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Soft Skills</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {softSkills.map((skill) => (
                            <div key={skill.name} className="p-4 border rounded-lg space-y-2">
                                <div className="flex justify-between items-baseline">
                                    <span className="font-medium">{skill.name}</span>
                                    <span className="text-sm text-muted-foreground">{skill.current}%</span>
                                </div>
                                <Progress value={skill.current} />
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>

        <div className="grid gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>Skillset Graph</CardTitle>
                    <CardDescription>A constellation of your technical abilities.</CardDescription>
                </CardHeader>
                <CardContent>
                    <SkillsetGraph />
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Non-Technical Skills</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {nonTechnicalSkills.map((skill) => (
                        <div key={skill.name} className="p-4 border rounded-lg space-y-2">
                            <div className="flex justify-between items-baseline">
                                <span className="font-medium">{skill.name}</span>
                                <span className="text-sm text-muted-foreground">{skill.current}%</span>
                            </div>
                            <Progress value={skill.current} />
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
