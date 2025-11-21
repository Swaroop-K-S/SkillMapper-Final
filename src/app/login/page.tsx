import { AppLogo } from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-6">
      <AppLogo appName="SkillMapper.AI" />
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Welcome to SkillMapper.AI</CardTitle>
          <CardDescription>
            Select a role to explore the application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            <Button asChild variant="outline">
              <Link href="/student">Student</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/hr">HR</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin">Admin</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
