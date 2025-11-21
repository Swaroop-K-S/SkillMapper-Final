
'use client';

import { DragEvent, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Layout } from 'react-grid-layout';
import { Button } from './ui/button';
import { useDashboardUI } from '@/context/DashboardUIContext';
import { widgetDefaults } from './dashboard/grid';
import { WidgetConfig } from '@/app/student/page';
import { WidgetThumbnail } from './widget-thumbnail';

export type WidgetItem = {
  id: string;
  name: string;
  icon: React.ElementType;
  previewType: 'chart' | 'list' | 'stat' | 'map' | 'matrix' | 'special';
};

interface WidgetDrawerProps {
  isOpen: boolean;
  allWidgets: Record<string, WidgetConfig>;
  currentLayout: Layout[];
  onDragStart: () => void;
  isDragging: boolean;
}


const DraggableWidget = ({ widget, onDragStart }: { widget: WidgetItem, onDragStart: (e: DragEvent<HTMLDivElement>) => void }) => {

  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('text/plain', ''); 
    e.dataTransfer.effectAllowed = 'move';
    
    e.dataTransfer.setData('widgetId', widget.id);

    const dims = widgetDefaults[widget.id];
    if (dims) {
        e.dataTransfer.setData("widgetDims", JSON.stringify({ w: dims.w, h: dims.h }));
    }
    
    onDragStart(e);
  };

  return (
    <div
      draggable
      unselectable="on" 
      onDragStart={handleDragStart}
      className="cursor-move"
    >
      <WidgetThumbnail 
        title={widget.name}
        icon={widget.icon}
        previewType={widget.previewType}
      />
    </div>
  );
};


export function WidgetDrawer({ isOpen, allWidgets, currentLayout, onDragStart, isDragging }: WidgetDrawerProps) {
  const { setEditMode } = useDashboardUI();
  const [isMinimized, setIsMinimized] = useState(false);

  const availableWidgets = useMemo(() => {
    const currentWidgetIds = new Set(currentLayout.map(item => item.i));
    return Object.entries(allWidgets)
      .filter(([id]) => !currentWidgetIds.has(id))
      .map(([id, { name, icon, previewType }]) => ({ id, name, icon, previewType }));
  }, [allWidgets, currentLayout]);

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-t transition-transform duration-300 ease-in-out',
        (isOpen) ? 'translate-y-0' : 'translate-y-full',
        isDragging && 'translate-y-full',
        isMinimized && 'translate-y-[calc(100%-3.5rem)]'
      )}
    >
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold">Available Widgets</h3>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setEditMode(false)}>
                    <Check className="mr-2 h-4 w-4" />
                    Done
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsMinimized(!isMinimized)}>
                    {isMinimized ? <ChevronUp /> : <ChevronDown />}
                </Button>
            </div>
        </div>
        <ScrollArea className="h-32">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {availableWidgets.map((widget) => (
                <DraggableWidget 
                  key={widget.id} 
                  widget={widget}
                  onDragStart={onDragStart}
                />
            ))}
            </div>
        </ScrollArea>
      </div>
    </div>
  );
}
