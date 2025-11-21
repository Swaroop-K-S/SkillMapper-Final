import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppLogo({ className, appName = "SkillMapper.AI" }: { className?: string, appName?: string }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-lg font-bold tracking-tighter text-primary font-headline',
        className
      )}
    >
      <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
        <BrainCircuit className="h-5 w-5" />
      </div>
      <span>{appName}</span>
    </div>
  );
}
