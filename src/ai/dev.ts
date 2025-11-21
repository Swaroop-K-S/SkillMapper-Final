import { config } from 'dotenv';
config();

import '@/ai/flows/calculate-ai-readiness-score.ts';
import '@/ai/flows/provide-ai-weekly-summary.ts';
import '@/ai/flows/generate-personalized-tasks.ts';
import '@/ai/flows/explain-code.ts';
import '@/ai/flows/contextual-chat.ts';
import '@/ai/flows/evaluate-interview-answer.ts';
