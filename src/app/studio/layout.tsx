
import { AppSidebar } from "@/components/app-sidebar";
import { DashboardUIProvider } from "@/context/DashboardUIContext";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <DashboardUIProvider>
        <div className="h-screen w-full flex overflow-hidden bg-black">
          <AppSidebar collapsed={true} />
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </DashboardUIProvider>
    </SidebarProvider>
  );
}
