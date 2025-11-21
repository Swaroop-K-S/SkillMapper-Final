import { MainLayout } from '@/components/main-layout';

export default function RoadmapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}
