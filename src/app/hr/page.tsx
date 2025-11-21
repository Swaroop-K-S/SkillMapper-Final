
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserNav } from '@/components/user-nav';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { hrAnalytics } from '@/lib/data';
import { ReadinessDistributionChart } from '@/components/charts/readiness-distribution-chart';

function getRiskBadgeVariant(risk: 'low' | 'medium' | 'high') {
  switch (risk) {
    case 'high':
      return 'destructive';
    case 'medium':
      return 'secondary';
    default:
      return 'default';
  }
}

const ChangeIndicator = ({ value }: { value: number }) => {
  if (value > 0) {
    return (
      <span className="flex items-center text-green-500">
        <ArrowUp className="h-3 w-3 mr-1" /> {value}%
      </span>
    );
  }
  if (value < 0) {
    return (
      <span className="flex items-center text-red-500">
        <ArrowDown className="h-3 w-3 mr-1" /> {Math.abs(value)}%
      </span>
    );
  }
  return (
    <span className="flex items-center text-muted-foreground">
      <Minus className="h-3 w-3 mr-1" /> 0%
    </span>
  );
};

const topImprovers = [...hrAnalytics.students]
  .sort((a, b) => b.lastWeekChange - a.lastWeekChange)
  .slice(0, 5);
const atRisk = hrAnalytics.students.filter(
  (s) => s.riskStatus === 'high' || s.riskStatus === 'medium'
);

export default function HRPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  return (
    <div className="flex-1 space-y-4 p-4 md:p-6 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-4xl font-bold tracking-tight font-headline">
          HR Analytics
        </h1>
        <UserNav />
      </div>

      {isClient && (
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Student List</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="lg:col-span-4">
                <CardHeader>
                  <CardTitle>Class Readiness Distribution</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <ReadinessDistributionChart
                    data={hrAnalytics.readinessDistribution}
                  />
                </CardContent>
              </Card>
              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle>Skill Heatmap</CardTitle>
                  <CardDescription>
                    Average proficiency across the cohort.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Skill</TableHead>
                        <TableHead className="text-right">Average Score</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {hrAnalytics.skillHeatmap.map((skill) => (
                        <TableRow key={skill.skill}>
                          <TableCell>{skill.skill}</TableCell>
                          <TableCell className="text-right font-medium">
                            {skill.average}%
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Top Improvers (Last 7 Days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableBody>
                      {topImprovers.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell>{student.name}</TableCell>
                          <TableCell className="text-right">
                            <ChangeIndicator value={student.lastWeekChange} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>At-Risk Students</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableBody>
                      {atRisk.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell>{student.name}</TableCell>
                          <TableCell className="text-right">
                            <Badge
                              variant={getRiskBadgeVariant(student.riskStatus)}
                              className="capitalize"
                            >
                              {student.riskStatus} Risk
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>All Students</CardTitle>
                <CardDescription>
                  Detailed view of all students in the cohort.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Readiness</TableHead>
                      <TableHead>Last Week</TableHead>
                      <TableHead>Overall Change</TableHead>
                      <TableHead>Risk Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {hrAnalytics.students.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">
                          {student.name}
                        </TableCell>
                        <TableCell>{student.readiness}%</TableCell>
                        <TableCell>
                          <ChangeIndicator value={student.lastWeekChange} />
                        </TableCell>
                        <TableCell>
                          <ChangeIndicator value={student.overallChange} />
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={getRiskBadgeVariant(student.riskStatus)}
                            className="capitalize"
                          >
                            {student.riskStatus}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
