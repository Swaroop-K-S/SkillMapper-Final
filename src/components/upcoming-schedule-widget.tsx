
'use client';

import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Calendar, Clock } from 'lucide-react';

const scheduleData = [
  { event: 'Hackathon', date: 'Nov 24', time: '9:00 AM' },
  { event: 'React Quiz', date: 'Nov 26', time: '2:00 PM' },
  { event: 'Project Deadline', date: 'Dec 1', time: '11:59 PM' },
];

interface UpcomingScheduleWidgetProps {
  isEditMode?: boolean;
  w?: number;
  h?: number;
}


// Sub-component for w=1, h=1
const NextTaskFocus = () => {
    const nextTask = scheduleData[0];
    return (
        <div className="h-full flex flex-col items-center justify-center text-center p-2 cursor-pointer" onClick={() => console.log(`startFocusSession(${nextTask.event})`)}>
            <p className="text-3xl font-bold">9:00</p>
            <p className="text-sm -mt-1">AM</p>
            <p className="text-xs text-muted-foreground mt-1 leading-tight">{nextTask.event}</p>
        </div>
    )
};

// Sub-component for h>=2
const DailyAgenda = () => (
     <div className="flex-1 space-y-4 p-4">
        {scheduleData.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-2 rounded-lg cursor-pointer hover:bg-muted/50"
            onClick={() => console.log("Open edit modal")}
          >
            <div className="flex flex-col items-center">
              <p className="text-xs text-muted-foreground">{item.date.split(' ')[0]}</p>
              <p className="font-bold text-lg">{item.date.split(' ')[1]}</p>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">{item.event}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{item.time}</p>
            </div>
          </div>
        ))}
      </div>
);

// Sub-component for w>=2, h>=2
const MiniDayGrid = () => (
    <div className="grid grid-cols-3 grid-rows-3 gap-1 p-4 h-full">
        {Array.from({ length: 9 }).map((_, index) => {
            const event = scheduleData[index];
            return (
                <div key={index} className={cn("rounded-md p-1.5 text-xs flex flex-col justify-between", event ? 'bg-primary/20 border border-primary/30' : 'bg-muted/50')}>
                    <span className="font-bold">{9 + index}:00</span>
                    {event && <p className="text-[10px] leading-tight">{event.event}</p>}
                </div>
            )
        })}
    </div>
);


export function UpcomingScheduleWidget({ isEditMode, w = 2, h = 2 }: UpcomingScheduleWidgetProps) {

  const renderContent = () => {
    if (w === 1 && h === 1) {
        return <NextTaskFocus />;
    }
    if (w >= 2 && h >= 2) {
        return <MiniDayGrid />;
    }
    if (h >= 2) { // Tall
        return <DailyAgenda />;
    }
    // Default to DailyAgenda for any other wide-but-not-tall scenario
    return <DailyAgenda />;
  }


  return (
    <>
      <CardHeader className={cn(isEditMode && 'drag-handle cursor-move')}>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          <span>Upcoming Schedule</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
          {renderContent()}
      </CardContent>
    </>
  );
}
