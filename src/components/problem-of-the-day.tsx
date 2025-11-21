

import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Lightbulb } from "lucide-react";

export function ProblemOfTheDay() {
    return (
        <div className={cn(
            "rounded-lg p-3 space-y-2 bg-slate-900 text-slate-200"
        )}>
            <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                <h4 className="font-semibold text-sm">Problem of the Day</h4>
            </div>
            <p className="text-sm">
                Reverse a string.
            </p>
            <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs border-green-500/50 text-green-600">
                    Easy
                </Badge>
                <Button variant="secondary" size="sm" className="h-7 text-xs bg-indigo-600 hover:bg-indigo-500 text-white">
                    Solve Now
                </Button>
            </div>
        </div>
    )
}
