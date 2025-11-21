
'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { cn } from '@/lib/utils';
import { SidebarProvider } from './ui/sidebar';
import { DashboardUIProvider } from '@/context/DashboardUIContext';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardUIProvider>
        <div className="min-h-screen">
          <AppSidebar />
          <main className="md:pl-64">
              {children}
          </main>
        </div>
      </DashboardUIProvider>
    </SidebarProvider>
  );
}
