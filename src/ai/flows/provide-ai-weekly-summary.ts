'use server';

/**
 * @fileOverview Generates an AI-powered weekly summary for students, highlighting their strengths, weaknesses, and top priorities.
 *
 * - provideAIWeeklySummary - A function that generates the AI weekly summary.
 * - AIWeeklySummaryInput - The input type for the provideAIWeeklySummary function.
 * - AIWeeklySummaryOutput - The return type for the provideAIWeeklySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIWeeklySummaryInputSchema = z.object({
  uid: z.string().describe('The user ID of the student.'),
  weekId: z.string().describe('The week ID for the report.'),
});
export type AIWeeklySummaryInput = z.infer<typeof AIWeeklySummaryInputSchema>;

const AIWeeklySummaryOutputSchema = z.object({
  headline: z.string().describe('A brief headline summarizing the week.'),
  strengths: z.array(z.string()).describe('An array of strengths identified.'),
  weaknesses: z.array(z.string()).describe('An array of weaknesses identified.'),
  topPriorities: z.array(z.object({
    priority: z.string().describe('A prioritized task or goal.'),
    reason: z.string().describe('The reason for the priority.'),
  })).describe('An array of top priorities for the student.'),
  confidence: z.number().describe('A confidence score for the summary (0-1).'),
  source: z.enum(['mock', 'ai']).describe('The source of the summary data.'),
  generatedAt: z.string().describe('The timestamp when the summary was generated.'),
});
export type AIWeeklySummaryOutput = z.infer<typeof AIWeeklySummaryOutputSchema>;

export async function provideAIWeeklySummary(input: AIWeeklySummaryInput): Promise<AIWeeklySummaryOutput> {
  return provideAIWeeklySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiWeeklySummaryPrompt',
  input: {schema: AIWeeklySummaryInputSchema},
  output: {schema: AIWeeklySummaryOutputSchema},
  prompt: `You are an AI career coach providing weekly summaries for students.

  Analyze the student's performance data and provide a concise summary of their strengths, weaknesses, and top priorities for the upcoming week.

  Student ID: {{{uid}}}
  Week ID: {{{weekId}}}

  Format the output as a JSON object conforming to the following schema:
  \`\`\`json
  {{zodToJson(AIWeeklySummaryOutputSchema)}}
  \`\`\`
  `,
});

const provideAIWeeklySummaryFlow = ai.defineFlow(
  {
    name: 'provideAIWeeklySummaryFlow',
    inputSchema: AIWeeklySummaryInputSchema,
    outputSchema: AIWeeklySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

