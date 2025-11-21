
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock } from "lucide-react";

const tasks = [
    { title: "React Hooks Quiz", due: "Today", completed: false },
    { title: "Setup Project Backend", due: "Tomorrow", completed: false },
    { title: "Peer Code Review", due: "Nov 28th", completed: true },
];

export function UpNextWidget() {
  return (
    <Card className="bg-[#151923] border-slate-800 h-full">
      <CardHeader>
        <CardTitle className="text-white">Up Next</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {tasks.map(task => (
            <li key={task.title} className="flex items-center">
              <div className="flex-shrink-0">
                {task.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : (
                  <div className="h-5 w-5 rounded-full border-2 border-primary" />
                )}
              </div>
              <div className="ml-4 flex-1">
                <p className={`font-medium ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>{task.title}</p>
                {!task.completed && (
                  <div className="flex items-center text-xs text-slate-400 mt-1">
                    <Clock className="h-3 w-3 mr-1" />
                    <span>Due: {task.due}</span>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
