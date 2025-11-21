
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, Star, Trophy } from "lucide-react";

const stats = [
    { title: "Current Streak", value: "5 Days", icon: Flame, color: "text-orange-500" },
    { title: "Total XP", value: "1,250 XP", icon: Star, color: "text-yellow-500" },
    { title: "Global Rank", value: "Top 5%", icon: Trophy, color: "text-green-500" },
];

export function QuickStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map(stat => (
        <Card key={stat.title} className="bg-[#151923] border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
