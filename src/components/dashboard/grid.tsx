
'use client';

import React, { useState, useEffect, useCallback, DragEvent } from 'react';
import { Responsive, WidthProvider, Layout } from 'react-grid-layout';
import { cn } from '@/lib/utils';
import { debounce } from 'lodash';
import { DashboardWidget } from './widget';

const ResponsiveGridLayout = WidthProvider(Responsive);

export type LayoutPreset = 'learning' | 'building' | 'hunting';

export const defaultLayouts: Record<string, Record<LayoutPreset, Layout[]>> = {
  lg: {
    learning: [
        { i: 'active-projects', x: 0, y: 0, w: 6, h: 9 },
        { i: 'todays-tasks', x: 6, y: 0, w: 3, h: 9 },
        { i: 'job-readiness', x: 9, y: 0, w: 3, h: 5 },
        { i: 'monthly-growth', x: 9, y: 5, w: 3, h: 4 },
        { i: 'journey-timeline', x: 0, y: 9, w: 6, h: 10 },
        { i: 'skill-gap-analysis', x: 6, y: 9, w: 6, h: 10 },
    ],
    building: [
        { i: 'active-projects', x: 0, y: 0, w: 8, h: 12 },
        { i: 'todays-tasks', x: 8, y: 0, w: 4, h: 12 },
        { i: 'contribution-heatmap', x: 0, y: 12, w: 5, h: 7 },
        { i: 'skillset-matrix', x: 5, y: 12, w: 7, h: 7 },
        { i: 'brain-battery', x: 0, y: 19, w: 5, h: 7},
    ],
    hunting: [
        { i: 'dream-company', x: 0, y: 0, w: 6, h: 8 },
        { i: 'market-pulse', x: 6, y: 0, w: 6, h: 8 },
        { i: 'skillset-matrix', x: 6, y: 2, w: 6, h: 7 },
        { i: 'certification-vault', x: 0, y: 6, w: 6, h: 3 },
        { i: 'upcoming-schedule', x: 0, y: 9, w: 4, h: 6 },
        { i: 'activity-streak', x: 4, y: 9, w: 4, h: 6 },
    ]
  }
};

export const widgetDefaults: Record<string, { w: number, h: number }> = {
    'active-projects': { w: 6, h: 9 },
    'todays-tasks': { w: 3, h: 9 },
    'leaderboard': { w: 3, h: 9 },
    'journey-timeline': { w: 6, h: 10 },
    'job-readiness': { w: 3, h: 5 },
    'skill-gap-analysis': { w: 3, h: 5 },
    'monthly-growth': { w: 6, h: 5 },
    'contribution-heatmap': { w: 5, h: 7 },
    'skillset-matrix': { w: 7, h: 7 },
    'dream-company': { w: 6, h: 8 },
    'market-pulse': { w: 6, h: 8 },
    'certification-vault': { w: 6, h: 3 },
    'upcoming-schedule': { w: 4, h: 6 },
    'activity-streak': { w: 4, h: 6 },
    'brain-battery': { w: 5, h: 7 },
};

interface DashboardGridProps {
  isEditing: boolean;
  layoutPreset: LayoutPreset;
  allWidgets: Record<string, { component: React.ReactNode, name: string }>;
  currentLayout: Layout[];
  setCurrentLayout: (layout: Layout[]) => void;
  onDropComplete: () => void;
}

export function DashboardGrid({ 
    isEditing,
    layoutPreset,
    allWidgets,
    currentLayout,
    setCurrentLayout,
    onDropComplete,
}: DashboardGridProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [droppingItem, setDroppingItem] = useState<{i: string, w: number, h: number} | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const saveLayoutsToLocalStorage = useCallback(
    debounce((allLayouts: Record<string, Record<string, Layout[]>>) => {
      try {
        const serialisedLayouts = JSON.stringify(allLayouts);
        localStorage.setItem('dashboard-layouts', serialisedLayouts);
      } catch (error) {
        console.error("Could not save layouts to local storage:", error);
      }
    }, 500),
    []
  );

  const handleLayoutChange = (newLayout: Layout[], allLayouts: Record<string, Layout[]>) => {
    if (!isEditing) return;
    
    setCurrentLayout(newLayout);
    
    const layoutsFromParent = JSON.parse(localStorage.getItem('dashboard-layouts') || '{}');
    const updatedLayouts = {
        ...layoutsFromParent,
        lg: {
            ...(layoutsFromParent.lg || {}),
            [layoutPreset]: newLayout
        }
    };
    saveLayoutsToLocalStorage(updatedLayouts);
  };
  
  const onRemoveItem = (itemId: string) => {
    const newLayout = currentLayout.filter(item => item.i !== itemId);
    setCurrentLayout(newLayout);

    const layoutsFromParent = JSON.parse(localStorage.getItem('dashboard-layouts') || '{}');
     const updatedLayouts = {
        ...layoutsFromParent,
        lg: {
            ...(layoutsFromParent.lg || {}),
            [layoutPreset]: newLayout
        }
    };
    saveLayoutsToLocalStorage(updatedLayouts);
  };

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const widgetId = e.dataTransfer.getData('widgetId');
    const widgetDims = e.dataTransfer.getData('widgetDims');
    
    if (widgetId && widgetDims && (!droppingItem || droppingItem.i !== widgetId)) {
      const { w, h } = JSON.parse(widgetDims);
      setDroppingItem({ i: widgetId, w, h });
    }
  }

  const onDrop = (layout: Layout[], item: Layout, e: DragEvent) => {
    const widgetId = e.dataTransfer?.getData('widgetId');
    if (!widgetId) return;

    if (currentLayout.find(l => l.i === widgetId)) {
        return;
    }

    const defaults = widgetDefaults[widgetId];
    const newItem: Layout = {
        ...item,
        i: widgetId,
        w: defaults?.w || 2,
        h: defaults?.h || 4,
    };
    
    const newCurrentLayout = [...layout, newItem];
    setCurrentLayout(newCurrentLayout);

    const layoutsFromParent = JSON.parse(localStorage.getItem('dashboard-layouts') || '{}');
    const updatedLayouts = {
        ...layoutsFromParent,
        lg: {
            ...(layoutsFromParent.lg || {}),
            [layoutPreset]: newCurrentLayout
        }
    };
    saveLayoutsToLocalStorage(updatedLayouts);
    setDroppingItem(null); // Clear dropping item after drop
    onDropComplete();
  };

  if (!isMounted) return null;

  return (
    <div onDragOver={onDragOver}>
        <ResponsiveGridLayout
        className={cn("layout", isEditing && "border-2 border-dashed border-slate-500 rounded-xl p-2")}
        layouts={{ lg: currentLayout }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={30}
        isDraggable={isEditing}
        isResizable={isEditing}
        onLayoutChange={handleLayoutChange}
        onDrop={onDrop}
        isDroppable={isEditing}
        droppingItem={droppingItem || undefined}
        draggableHandle=".drag-handle"
        compactType="vertical"
        resizeHandles={['s', 'w', 'e', 'n', 'sw', 'nw', 'se', 'ne']}
        >
        {currentLayout.map((item) => {
            const widgetConfig = allWidgets[item.i];
            if (!widgetConfig) return null;
            return (
            <div key={item.i}>
                <DashboardWidget
                    title={widgetConfig.name}
                    isEditing={isEditing}
                    onRemove={() => onRemoveItem(item.i)}
                    className={cn(item.i.includes("chart") && "p-0")}
                >
                    {React.cloneElement(widgetConfig.component as React.ReactElement, { w: item.w, h: item.h })}
                </DashboardWidget>
            </div>
            );
        })}
        </ResponsiveGridLayout>
    </div>
  );
}
