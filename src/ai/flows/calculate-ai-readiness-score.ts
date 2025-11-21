'use server';
/**
 * @fileOverview Calculates the AI readiness score for a student using AI models.
 *
 * - calculateAIReadinessScore - A function that calculates the readiness score.
 * - CalculateAIReadinessScoreInput - The input type for the calculateAIReadinessScore function.
 * - CalculateAIReadinessScoreOutput - The return type for the calculateAIReadinessScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculateAIReadinessScoreInputSchema = z.object({
  uid: z.string().describe('The unique identifier of the student.'),
  skillScores: z
    .record(z.number())
    .describe('A map of skill names to their corresponding scores.'),
  effectiveWeights: z
    .record(z.number())
    .describe('A map of weights for each skill.'),
  weightsVersion: z.string().describe('The version of the weights being used.'),
});

export type CalculateAIReadinessScoreInput = z.infer<
  typeof CalculateAIReadinessScoreInputSchema
>;

const CalculateAIReadinessScoreOutputSchema = z.object({
  readinessScore: z
    .number()
    .describe('The calculated AI readiness score for the student.'),
});

export type CalculateAIReadinessScoreOutput = z.infer<
  typeof CalculateAIReadinessScoreOutputSchema
>;

export async function calculateAIReadinessScore(
  input: CalculateAIReadinessScoreInput
): Promise<CalculateAIReadinessScoreOutput> {
  return calculateAIReadinessScoreFlow(input);
}

const readinessScorePrompt = ai.definePrompt({
  name: 'readinessScorePrompt',
  input: {schema: CalculateAIReadinessScoreInputSchema},
  output: {schema: CalculateAIReadinessScoreOutputSchema},
  prompt: `You are an AI model that calculates a student's readiness score based on their skills and task completion.

  Skill Scores: {{{skillScores}}}
  Effective Weights: {{{effectiveWeights}}}
  Weights Version: {{{weightsVersion}}}

  Calculate the readiness score using the provided information.
  Return only a JSON object that matches the schema for CalculateAIReadinessScoreOutputSchema.
  `,
});

const calculateAIReadinessScoreFlow = ai.defineFlow(
  {
    name: 'calculateAIReadinessScoreFlow',
    inputSchema: CalculateAIReadinessScoreInputSchema,
    outputSchema: CalculateAIReadinessScoreOutputSchema,
  },
  async input => {
    const {output} = await readinessScorePrompt(input);
    return output!;
  }
);
