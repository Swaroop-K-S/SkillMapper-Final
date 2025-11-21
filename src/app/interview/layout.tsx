import { MainLayout } from '@/components/main-layout';

export default function InterviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}
