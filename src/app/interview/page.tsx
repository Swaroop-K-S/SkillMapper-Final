'use client';

import { useState } from 'react';
import { InterviewLobby } from '@/components/interview-lobby';
import { InterviewSession, InterviewConfig } from '@/components/interview-session';

export default function InterviewPage() {
  const [interviewConfig, setInterviewConfig] = useState<InterviewConfig | null>(null);

  const handleStartInterview = (config: InterviewConfig) => {
    setInterviewConfig(config);
  };

  const handleEndInterview = () => {
    setInterviewConfig(null);
  }

  return (
    <div className="h-[calc(100vh-56px)] overflow-hidden">
      {interviewConfig ? (
        <InterviewSession config={interviewConfig} onEnd={handleEndInterview} />
      ) : (
        <InterviewLobby onStart={handleStartInterview} />
      )}
    </div>
  );
}
