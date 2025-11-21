
'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { DashboardUIProvider, useDashboardUI } from '@/context/DashboardUIContext';
import { cn } from '@/lib/utils';

function StudentLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEditing } = useDashboardUI();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#0f111a]">
      <AppSidebar />
      <main className={cn(
        "flex-1 overflow-y-auto relative transition-all duration-300 ease-in-out",
        !isEditing ? "md:pl-64" : "md:pl-0"
      )}>
        {children}
      </main>
    </div>
  );
}


export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <DashboardUIProvider>
        <StudentLayoutContent>{children}</StudentLayoutContent>
      </DashboardUIProvider>
    </SidebarProvider>
  );
}
