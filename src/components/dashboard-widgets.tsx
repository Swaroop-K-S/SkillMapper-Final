
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export function DashboardWidgets() {
  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Card 1: Stats */}
      <Card className="bg-slate-900/50 border-slate-800 rounded-xl">
        <CardHeader>
          <CardTitle className="text-slate-200 font-semibold">
            Weekly Tests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-slate-200">24/30</p>
          <p className="text-xs text-slate-400">Passed</p>
          <Progress value={(24 / 30) * 100} className="mt-2 h-2 [&>*]:bg-purple-600" />
        </CardContent>
      </Card>

      {/* Card 2: List */}
      <Card className="bg-slate-900/50 border-slate-800 rounded-xl">
        <CardHeader>
          <CardTitle className="text-slate-200 font-semibold">
            Top Skills
          </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex flex-wrap gap-2">
                <Badge className="bg-slate-800 text-slate-300">React</Badge>
                <Badge className="bg-slate-800 text-slate-300">Figma</Badge>
                <Badge className="bg-slate-800 text-slate-300">Python</Badge>
            </div>
        </CardContent>
      </Card>

      {/* Card 3: Activity */}
      <Card className="bg-slate-900/50 border-slate-800 rounded-xl">
        <CardHeader>
          <CardTitle className="text-slate-200 font-semibold">
            Upcoming
          </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-slate-400">System Design Interview - 2:00 PM</p>
        </CardContent>
      </Card>
    </div>
  );
}
