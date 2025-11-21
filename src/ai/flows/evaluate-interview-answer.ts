'use server';
/**
 * @fileOverview An AI flow for evaluating a candidate's answer in a mock interview.
 *
 * - evaluateInterviewAnswer - A function that takes interview context and returns a performance evaluation.
 * - InterviewEvaluationInput - The input type for the function.
 * - InterviewEvaluationOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterviewEvaluationInputSchema = z.object({
  topic: z.string().describe('The topic of the interview (e.g., DSA, System Design).'),
  difficulty: z.string().describe('The difficulty level (e.g., Junior, Senior).'),
  chatHistory: z.string().describe('The JSON string of the conversation history between the AI and the candidate.'),
  code: z.string().describe('The code snippet written by the candidate to solve the problem.'),
});
export type InterviewEvaluationInput = z.infer<typeof InterviewEvaluationInputSchema>;

const InterviewEvaluationOutputSchema = z.object({
  pass: z.boolean().describe('Whether the candidate passed this question based on the provided solution.'),
  feedback: z.string().describe('Detailed, constructive feedback on the candidate\'s performance, code, and communication.'),
  timeComplexity: z.string().describe('The time complexity of the provided code solution (e.g., O(n), O(n log n)).'),
  spaceComplexity: z.string().describe('The space complexity of the provided code solution (e.g., O(1), O(n)).'),
});
export type InterviewEvaluationOutput = z.infer<typeof InterviewEvaluationOutputSchema>;

export async function evaluateInterviewAnswer(
  input: InterviewEvaluationInput
): Promise<InterviewEvaluationOutput> {
  return evaluateAnswerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'evaluateInterviewPrompt',
  input: {schema: InterviewEvaluationInputSchema},
  output: {schema: InterviewEvaluationOutputSchema},
  prompt: `You are an expert technical interviewer at a top tech company. Your task is to evaluate a candidate's answer to an interview question.

  Interview Context:
  - Topic: {{{topic}}}
  - Difficulty: {{{difficulty}}}

  Analyze the following conversation and the candidate's code solution.

  Chat History:
  {{{chatHistory}}}

  Candidate's Code:
  \`\`\`
  {{{code}}}
  \`\`\`

  Based on the analysis, provide the following:
  1.  A "pass" or "fail" determination. A "pass" requires a largely correct and reasonably optimized solution. Minor syntax errors are acceptable if the logic is sound.
  2.  Detailed, constructive feedback. Comment on their problem-solving approach, the correctness of their code, code style, and how they communicated their thoughts.
  3.  The time and space complexity of their solution. Be accurate.

  Your response MUST be a valid JSON object matching the InterviewEvaluationOutputSchema.`,
});

const evaluateAnswerFlow = ai.defineFlow(
  {
    name: 'evaluateAnswerFlow',
    inputSchema: InterviewEvaluationInputSchema,
    outputSchema: InterviewEvaluationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
