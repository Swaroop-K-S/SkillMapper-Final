import { MainLayout } from '@/components/main-layout';

export default function ProjectDetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}
