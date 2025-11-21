
'use client';

import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import { momentLocalizer, EventPropGetter, SlotInfo } from 'react-big-calendar';
import moment from 'moment';
import dynamic from 'next/dynamic';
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
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, BookCheck, ClipboardList } from 'lucide-react';
import { useState, useCallback } from 'react';
import { AddEventDialog } from '@/components/add-event-dialog';
import { FocusTimerWidget } from '@/components/focus-timer-widget';
import { useToast } from '@/hooks/use-toast';
import { TimeDistributionChart } from '@/components/charts/time-distribution-chart';
import { StrategicToolbar } from '@/components/strategic-toolbar';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TaskBacklog, ExternalEvent } from '@/components/task-backlog';


const DraggableCalendar = withDragAndDrop(
    dynamic(() => import('react-big-calendar').then((mod) => mod.Calendar), { ssr: false })
);

const localizer = momentLocalizer(moment);

export type MyEvent = {
  title: string;
  start: Date;
  end: Date;
  type: 'work_log' | 'test' | 'todo';
  isDraggable?: boolean;
};

const initialEvents: MyEvent[] = [
    {
        title: 'Work on E-commerce project',
        start: moment().subtract(2, 'days').toDate(),
        end: moment().subtract(2, 'days').add(2, 'hours').toDate(),
        type: 'work_log',
    },
    {
        title: 'DSA Weekly Test',
        start: moment().add(1, 'day').hour(14).minute(0).toDate(),
        end: moment().add(1, 'day').hour(15).minute(0).toDate(),
        type: 'test',
    },
    {
        title: 'Plan next project phase',
        start: moment().subtract(1, 'day').hour(9).minute(0).toDate(),
        end: moment().subtract(1, 'day').hour(10).minute(0).toDate(),
        type: 'todo',
    },
    {
        title: 'System Design Final Exam',
        start: moment().add(7, 'days').hour(10).minute(0).toDate(),
        end: moment().add(7, 'days').hour(12).minute(0).toDate(),
        type: 'test',
    },
     {
        title: 'Review PRs',
        start: moment().subtract(1, 'day').hour(11).minute(0).toDate(),
        end: moment().subtract(1, 'day').hour(12).minute(0).toDate(),
        type: 'work_log',
    },
];

const eventPropGetter: EventPropGetter<MyEvent> = (event) => {
    let newStyle: React.CSSProperties = {
        color: 'white',
        borderRadius: '6px',
        border: 'none',
        fontSize: '10px',
        lineHeight: 1.1,
        padding: '2px 4px',
        wordWrap: 'break-word',
        overflow: 'hidden',
    };
    if (event.type === 'work_log') { // Deep Work (Coding)
        newStyle.background = 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)';
        newStyle.borderLeft = '4px solid #818cf8';
    } else if (event.type === 'test') { // High Stakes (Tests/Deadlines)
        newStyle.background = 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)';
        newStyle.borderLeft = '4px solid #fdba74';
    } else if (event.type === 'todo') { // Restorative (Learning/Reading)
        newStyle.background = 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)';
        newStyle.borderLeft = '4px solid #5eead4';
    }
    return {
        style: newStyle,
    };
};

const getIconForType = (type: MyEvent['type']) => {
    switch(type) {
        case 'test': return <AlertTriangle className="h-4 w-4 text-rose-500" />;
        case 'work_log': return <BookCheck className="h-4 w-4 text-emerald-500" />;
        case 'todo': return <ClipboardList className="h-4 w-4 text-indigo-500" />;
        default: return null;
    }
}

const timeDistributionData = [
  { name: 'Study', value: 40, color: 'hsl(var(--chart-1))' },
  { name: 'Projects', value: 30, color: 'hsl(var(--chart-2))' },
  { name: 'Idle', value: 30, color: 'hsl(var(--muted))' },
];


export default function SchedulePage() {
  const [events, setEvents] = useState<MyEvent[]>(initialEvents);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<SlotInfo | null>(null);
  const { toast } = useToast();

  const upcomingDeadlines = events.filter(event => event.type === 'test' && moment(event.start).isAfter(moment()));

  const handleSelectSlot = (slotInfo: SlotInfo) => {
    setSelectedSlot(slotInfo);
    setIsModalOpen(true);
  };

  const handleSaveEvent = (newEvent: Omit<MyEvent, 'start' | 'end'>) => {
    if (selectedSlot) {
      const eventToAdd: MyEvent = {
        ...newEvent,
        start: selectedSlot.start,
        end: selectedSlot.end,
      };
      setEvents(prev => [...prev, eventToAdd]);
    }
    setIsModalOpen(false);
    setSelectedSlot(null);
  };

  const handleLogSession = (session: { title: string; start: Date; end: Date; }) => {
    const newEvent: MyEvent = {
      ...session,
      type: 'work_log',
    };
    setEvents(prev => [...prev, newEvent]);
  };
  
  const handleAutoReschedule = () => {
    const now = new Date();
    const missedTasks = events.filter(event => event.type === 'todo' && moment(event.end).isBefore(now));

    if (missedTasks.length === 0) {
        toast({
            title: "No tasks to reschedule",
            description: "You're all caught up on your to-do items!",
        });
        return;
    }
    
    const newEvents = missedTasks.map((task, index) => {
        const duration = moment(task.end).diff(moment(task.start));
        const tomorrow = moment().add(1, 'day').hour(9).minute(0).second(0);
        const newStart = moment(tomorrow).add(index * duration);

        return {
            ...task,
            start: newStart.toDate(),
            end: newStart.add(duration).toDate(),
        }
    });

    setEvents(prev => [...prev.filter(e => !missedTasks.includes(e)), ...newEvents]);
    
    toast({
        title: "Tasks Rescheduled",
        description: `${missedTasks.length} missed task(s) have been moved to tomorrow.`,
    });
  };

  const handleDropFromOutside = useCallback(
    ({ start, end, event }: { start: Date; end: Date; event: ExternalEvent }) => {
      const newEvent: MyEvent = {
        title: event.title,
        start,
        end,
        type: event.energy === 'High' ? 'work_log' : 'todo',
        isDraggable: true,
      };
      setEvents((prev) => [...prev, newEvent]);
    },
    []
  );

  const moveEvent = useCallback(
    ({ event, start, end }: { event: MyEvent; start: Date; end: Date }) => {
      setEvents((prev) => {
        const existingEvent = prev.find((ev) => ev.start === event.start && ev.end === event.end && ev.title === event.title);
        if (existingEvent) {
          const filtered = prev.filter((ev) => ev !== existingEvent);
          return [...filtered, { ...existingEvent, start, end }];
        }
        return prev;
      });
    },
    []
  );

  const resizeEvent = useCallback(
    ({ event, start, end }: { event: MyEvent; start: Date; end: Date }) => {
      setEvents((prev) => {
        return prev.map((ev) =>
          ev.start === event.start && ev.end === event.end && ev.title === event.title ? { ...ev, start, end } : ev
        );
      });
    },
    []
  );


  return (
    <DndProvider backend={HTML5Backend}>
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
                  <BreadcrumbPage>Schedule</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-4xl font-bold tracking-tight font-headline">
                My Schedule
              </h1>
            </div>
          </div>
          <UserNav />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3">
              <TaskBacklog />
          </div>
          <div className="lg:col-span-6">
              <DraggableCalendar 
                  localizer={localizer} 
                  events={events} 
                  startAccessor="start"
                  endAccessor="end" 
                  defaultView="week"
                  min={new Date(0, 0, 0, 8, 0, 0)}
                  max={new Date(0, 0, 0, 23, 59, 59)}
                  eventPropGetter={eventPropGetter}
                  components={{
                    toolbar: (props) => <StrategicToolbar {...props} allEvents={events} onAutoReschedule={handleAutoReschedule} />,
                  }}
                  className="h-[700px]"
                  selectable={true}
                  onSelectSlot={handleSelectSlot}
                  onDropFromOutside={handleDropFromOutside}
                  onEventDrop={moveEvent}
                  onEventResize={resizeEvent}
                  resizable
              />
          </div>
          <div className="lg:col-span-3 flex flex-col gap-6">
              <FocusTimerWidget onLogSession={handleLogSession} />
              <Card className="bg-slate-900 border-slate-800 shrink-0">
                  <CardHeader>
                      <CardTitle>Upcoming Deadlines</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      {upcomingDeadlines.length > 0 ? (
                          upcomingDeadlines.map((event, index) => (
                              <div key={index} className="flex items-start gap-3">
                                  <div className="p-2 bg-slate-800 rounded-full mt-1">
                                      <AlertTriangle className="h-4 w-4 text-rose-500" />
                                  </div>
                                  <div>
                                      <p className="font-medium">{event.title}</p>
                                      <p className="text-sm text-muted-foreground">{moment(event.start).format('MMM D, h:mm A')}</p>
                                  </div>
                              </div>
                          ))
                      ) : (
                          <p className="text-sm text-muted-foreground">No upcoming test deadlines.</p>
                      )}
                  </CardContent>
              </Card>
              <Card className="bg-slate-900 border-slate-800 shrink-0 h-64">
                  <CardHeader>
                      <CardTitle>Time Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <TimeDistributionChart data={timeDistributionData} />
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
      {selectedSlot && (
        <AddEventDialog
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveEvent}
          slotInfo={selectedSlot}
        />
      )}
    </DndProvider>
  );
}
