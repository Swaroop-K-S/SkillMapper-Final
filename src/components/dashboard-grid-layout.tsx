
'use client';

import React, { useState, useEffect, useCallback, cloneElement } from 'react';
import { Responsive, WidthProvider, Layout } from 'react-grid-layout';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { debounce } from 'lodash';
import { DashboardWidget } from '@/components/dashboard/widget';

const ResponsiveGridLayout = WidthProvider(Responsive);

export type LayoutPreset = 'learning' | 'building' | 'hunting';

export const defaultLayouts: Record<string, Record<LayoutPreset, Layout[]>> = {
  lg: {
    learning: [
        { i: 'active-projects', x: 0, y: 0, w: 6, h: 9 },
        { i: 'todays-tasks', x: 6, y: 0, w: 3, h: 9 },
        { i: 'leaderboard', x: 9, y: 0, w: 3, h: 9 },
        { i: 'journey-timeline', x: 0, y: 9, w: 6, h: 10 },
        { i: 'weekly-test-report', x: 6, y: 9, w: 3, h: 5 },
        { i: 'skill-gap-analysis', x: 9, y: 9, w: 3, h: 5 },
        { i: 'monthly-growth', x: 6, y: 14, w: 6, h: 5 },
    ],
    building: [
        { i: 'active-projects', x: 0, y: 0, w: 8, h: 12 },
        { i: 'todays-tasks', x: 8, y: 0, w: 4, h: 12 },
        { i: 'contribution-heatmap', x: 0, y: 12, w: 5, h: 7 },
        { i: 'skillset-matrix', x: 5, y: 12, w: 7, h: 7 },
    ],
    hunting: [
        { i: 'job-match', x: 0, y: 0, w: 6, h: 6 },
        { i: 'market-pulse', x: 6, y: 0, w: 6, h: 2 },
        { i: 'skillset-matrix', x: 6, y: 2, w: 6, h: 7 },
        { i: 'certification-vault', x: 0, y: 6, w: 6, h: 3 },
        { i: 'upcoming-schedule', x: 0, y: 9, w: 4, h: 6 },
        { i: 'activity-streak', x: 4, y: 9, w: 4, h: 6 },
    ]
  }
};

const widgetDefaults: Record<string, { w: number, h: number }> = {
    'active-projects': { w: 6, h: 9 },
    'todays-tasks': { w: 3, h: 9 },
    'leaderboard': { w: 3, h: 9 },
    'journey-timeline': { w: 6, h: 10 },
    'weekly-test-report': { w: 3, h: 5 },
    'skill-gap-analysis': { w: 3, h: 5 },
    'monthly-growth': { w: 6, h: 5 },
    'contribution-heatmap': { w: 5, h: 7 },
    'skillset-matrix': { w: 7, h: 7 },
    'job-match': { w: 6, h: 6 },
    'market-pulse': { w: 6, h: 2 },
    'certification-vault': { w: 6, h: 3 },
    'upcoming-schedule': { w: 4, h: 6 },
    'activity-streak': { w: 4, h: 6 },
};

interface DashboardGridLayoutProps {
  isEditMode: boolean;
  setIsEditMode: (isEditMode: boolean) => void;
  layoutPreset: LayoutPreset;
  allWidgets: Record<string, { component: React.ReactNode, name: string }>;
}

export function DashboardGridLayout({ 
    isEditMode,
    setIsEditMode,
    layoutPreset,
    allWidgets,
}: DashboardGridLayoutProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [layouts, setLayouts] = useState<Record<string, Layout[]>>({});
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
    const storedLayouts = localStorage.getItem('dashboard-layouts');
    if (storedLayouts) {
      setLayouts(JSON.parse(storedLayouts));
    } else {
      setLayouts(defaultLayouts.lg);
    }
  }, []);

  const saveLayouts = useCallback(
    debounce((newLayouts: Record<string, Layout[]>) => {
      localStorage.setItem('dashboard-layouts', JSON.stringify(newLayouts));
    }, 500),
    []
  );

  const handleLayoutChange = (layout: Layout[], allLayouts: Record<string, Layout[]>) => {
    if (!isEditMode) return;
    setLayouts(allLayouts);
    saveLayouts(allLayouts);
  };

  const onDrop = (layout: Layout[], item: Layout) => {
    const widgetId = item.i;
    const defaults = widgetDefaults[widgetId];
    if (defaults) {
        item.w = defaults.w;
        item.h = defaults.h;
    }
    const newLayouts = { ...layouts, [layoutPreset]: [...layout, item] };
    setLayouts(newLayouts);
    saveLayouts(newLayouts);
  };
  
  const onRemoveItem = (itemId: string) => {
    const newLayout = layouts[layoutPreset].filter(item => item.i !== itemId);
    const newLayouts = { ...layouts, [layoutPreset]: newLayout };
    setLayouts(newLayouts);
    saveLayouts(newLayouts);
  };

  if (!isMounted) return null;

  const currentLayout = layouts[layoutPreset] || defaultLayouts.lg[layoutPreset];

  return (
    <ResponsiveGridLayout
      className={cn("layout", isEditMode && "border-2 border-dashed border-slate-500 rounded-xl p-2")}
      layouts={layouts}
      breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
      cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
      rowHeight={30}
      isDraggable={isEditMode}
      isResizable={isEditMode}
      onLayoutChange={handleLayoutChange}
      onDrop={onDrop}
      isDroppable={isEditMode}
      draggableHandle=".drag-handle"
      compactType="vertical"
      resizeHandles={['s', 'w', 'e', 'n', 'sw', 'nw', 'se', 'ne']}
    >
      {currentLayout.map(item => {
        const widgetConfig = allWidgets[item.i];
        if (!widgetConfig) return null;
        return (
          <div key={item.i}>
             <DashboardWidget 
                title={widgetConfig.name}
                isEditing={isEditMode}
                onRemove={() => onRemoveItem(item.i)}
             >
                {cloneElement(widgetConfig.component as React.ReactElement, { isEditing: isEditMode })}
              </DashboardWidget>
          </div>
        );
      })}
    </ResponsiveGridLayout>
  );
}
