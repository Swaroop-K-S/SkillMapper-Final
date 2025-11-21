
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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Crown } from 'lucide-react';

const leaderboardData = [
    { rank: 1, name: 'Casey Smith', xp: 4520, level: 8 },
    { rank: 2, name: 'Alex', xp: 4410, level: 8 },
    { rank: 3, name: 'Jordan Lee', xp: 4350, level: 7 },
    { rank: 4, name: 'Jamie Johnson', xp: 4200, level: 7 },
    { rank: 5, name: 'Taylor Garcia', xp: 4100, level: 7 },
    { rank: 6, name: 'Morgan Williams', xp: 3800, level: 6 },
    { rank: 7, name: 'Riley Brown', xp: 3500, level: 6 },
    { rank: 8, name: 'Pat Miller', xp: 3200, level: 5 },
]

export default function LeaderboardPage() {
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
                <BreadcrumbPage>Leaderboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl font-bold tracking-tight font-headline">
              Leaderboard
            </h1>
          </div>
        </div>
        <UserNav />
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Top Performers</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">Rank</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Level</TableHead>
                        <TableHead className="text-right">XP</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {leaderboardData.map((user) => (
                        <TableRow key={user.rank} className={user.name === 'Alex' ? 'bg-muted hover:bg-muted' : ''}>
                            <TableCell className="font-medium text-lg text-center">
                                {user.rank === 1 ? <Crown className="w-6 h-6 text-yellow-500" /> : user.rank}
                            </TableCell>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>
                                <Badge variant="secondary">Level {user.level}</Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono">{user.xp} XP</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
