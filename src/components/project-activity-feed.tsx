
'use client';

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ProjectActivity } from '@/lib/data';
import { GitCommit, CheckCircle2, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

interface ProjectActivityFeedProps {
  data: ProjectActivity[];
}

const groupActivitiesByDay = (activities: ProjectActivity[]) => {
  return activities.reduce((acc, activity) => {
    const date = parseISO(activity.timestamp);
    let dayLabel: string;

    if (isToday(date)) {
      dayLabel = 'Today';
    } else if (isYesterday(date)) {
      dayLabel = 'Yesterday';
    } else {
      dayLabel = format(date, 'MMMM d, yyyy');
    }

    if (!acc[dayLabel]) {
      acc[dayLabel] = [];
    }
    acc[dayLabel].push(activity);
    return acc;
  }, {} as Record<string, ProjectActivity[]>);
};

const ActivityIcon = ({ type }: { type: ProjectActivity['type'] }) => {
  const iconClass = 'h-4 w-4';
  switch (type) {
    case 'commit':
      return <GitCommit className={iconClass} />;
    case 'task':
      return <CheckCircle2 className={iconClass} />;
    case 'call':
      return <Phone className={iconClass} />;
    default:
      return null;
  }
};

const getUserColor = (userName: string) => {
    switch(userName) {
        case 'Alex': return 'text-blue-400';
        case 'Jordan': return 'text-pink-400';
        case 'Casey': return 'text-emerald-400';
        default: return 'text-slate-400';
    }
}

export function ProjectActivityFeed({ data }: ProjectActivityFeedProps) {
  const groupedActivities = groupActivitiesByDay(data);
  const sortedDays = Object.keys(groupedActivities).sort((a, b) => {
    if (a === 'Today') return -1;
    if (b === 'Today') return 1;
    if (a === 'Yesterday') return -1;
    if (b === 'Yesterday') return 1;
    return new Date(b).getTime() - new Date(a).getTime();
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Feed</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {sortedDays.map((day) => (
            <div key={day}>
              <h4 className="font-semibold text-sm mb-4 pb-2 border-b border-border">
                {day}
              </h4>
              <div className="space-y-4">
                {groupedActivities[day].map((activity) => (
                  <div key={activity.id} className="flex items-start gap-4">
                    <div className="p-2 bg-muted rounded-full mt-1">
                        <ActivityIcon type={activity.type} />
                    </div>
                    <div>
                        <p className="text-sm">
                            <span className={cn("font-semibold", getUserColor(activity.user))}>
                                {activity.user}
                            </span>
                            {' '}
                            {activity.action}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {format(parseISO(activity.timestamp), 'h:mm a')}
                        </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
