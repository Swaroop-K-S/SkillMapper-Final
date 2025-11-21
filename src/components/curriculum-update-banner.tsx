
'use client';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertTriangle, X } from 'lucide-react';

interface CurriculumUpdateBannerProps {
  onReview: () => void;
  onDismiss: () => void;
}

export function CurriculumUpdateBanner({ onReview, onDismiss }: CurriculumUpdateBannerProps) {
  return (
    <Alert variant="warning" className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-4">
        <AlertTriangle className="h-5 w-5 mt-1" />
        <div>
          <AlertTitle>Curriculum Updated!</AlertTitle>
          <AlertDescription>
            A new industry standard was detected. We've added a "Server Actions" module to your learning path to keep you ahead.
          </AlertDescription>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-1">
        <Button onClick={onReview}>Review Changes</Button>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onDismiss}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </Alert>
  );
}
