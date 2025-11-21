
'use client';

import { cn } from '@/lib/utils';
import { GripVertical, X } from 'lucide-react';
import React from 'react';
import { Button } from '../ui/button';

interface DashboardWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  title: string;
  isEditing: boolean;
  onRemove: () => void;
}

export const DashboardWidget = React.forwardRef<HTMLDivElement, DashboardWidgetProps>(
  ({ children, title, isEditing, onRemove, className, ...props }, ref) => {
    const { style, ...rest } = props;

    return (
      <div
        ref={ref}
        style={style}
        {...rest}
        className={cn(
          'h-full w-full bg-[#151923] border border-white/5 rounded-2xl overflow-hidden flex flex-col shadow-xl',
          !isEditing &&
            'transition-shadow duration-300 hover:shadow-[0_0_30px_-5px_rgba(124,58,237,0.3)]',
          className
        )}
      >
        <header
          className={cn(
            'h-10 px-4 flex items-center justify-between shrink-0',
            isEditing && 'drag-handle cursor-move'
          )}
        >
          <h3 className="text-sm font-semibold">{title}</h3>
          {isEditing && (
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground hover:text-destructive"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove();
                }}
              >
                <X className="h-4 w-4" />
              </Button>
              <GripVertical className="h-5 w-5 text-muted-foreground" />
            </div>
          )}
        </header>

        <div className="flex-1 min-h-0 relative p-4 pt-0">
            {children}
        </div>
      </div>
    );
  }
);

DashboardWidget.displayName = 'DashboardWidget';

