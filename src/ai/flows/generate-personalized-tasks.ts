'use server';

/**
 * @fileOverview A flow for generating personalized tasks for students based on their skill gaps and learning progress.
 *
 * - generatePersonalizedTasks - A function that generates personalized tasks for a student.
 * - GeneratePersonalizedTasksInput - The input type for the generatePersonalizedTasks function.
 * - GeneratePersonalizedTasksOutput - The return type for the generatePersonalizedTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedTasksInputSchema = z.object({
  uid: z.string().describe('The unique identifier of the student.'),
  skillScores: z
    .record(z.number())
    .describe('A map of skill names to scores for the student.'),
  effectiveWeights: z
    .record(z.number())
    .describe('A map of skill names to weights for task generation.'),
  weightsVersion: z.string().describe('The version of the weights being used.'),
});
export type GeneratePersonalizedTasksInput = z.infer<
  typeof GeneratePersonalizedTasksInputSchema
>;

const TaskSchema = z.object({
  type: z.string().describe('The type of the task (coding, mcq, softskill, project milestone).'),
  difficulty: z.string().describe('The difficulty level of the task.'),
  title: z.string().describe('The title of the task.'),
  description: z.string().describe('A detailed description of the task.'),
  samples: z.array(z.string()).describe('Example code snippets or questions.'),
  points: z.number().describe('The number of points awarded for completing the task.'),
  estMinutes: z.number().describe('The estimated time to complete the task in minutes.'),
  taskSource: z.string().describe('The source of the task (mock or ai).'),
  templateId: z.string().describe('The ID of the AI template used to generate the task.'),
  templateVersion: z.string().describe('The version of the AI template used.'),
});

const GeneratePersonalizedTasksOutputSchema = z.object({
  tasks: z.array(TaskSchema).describe('An array of personalized tasks for the student.'),
});
export type GeneratePersonalizedTasksOutput = z.infer<
  typeof GeneratePersonalizedTasksOutputSchema
>;

export async function generatePersonalizedTasks(
  input: GeneratePersonalizedTasksInput
): Promise<GeneratePersonalizedTasksOutput> {
  return generatePersonalizedTasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedTasksPrompt',
  input: {schema: GeneratePersonalizedTasksInputSchema},
  output: {schema: GeneratePersonalizedTasksOutputSchema},
  prompt: `You are an AI task generator that creates personalized tasks for students based on their skill gaps and learning progress.

  Generate a diverse set of tasks tailored to the student's weaknesses and align with their strengths using the provided skill scores and effective weights.

  Student ID: {{{uid}}}
  Skill Scores: {{JSON.stringify(skillScores)}}
  Effective Weights: {{JSON.stringify(effectiveWeights)}}
  Weights Version: {{{weightsVersion}}}

  Tasks should vary in type (coding, mcq, softskill, project milestone) and difficulty.
  Each task should include a title, description, samples, points, and estimated time.
  The tasks MUST align with the skill gaps identified based on the weights.
  Be sure to use templateId and templateVersion in the output.

  Output an array of tasks in JSON format:
  {
    tasks: [
      {
        type: string,
        difficulty: string,
        title: string,
        description: string,
        samples: string[],
        points: number,
        estMinutes: number,
        taskSource: 'mock' | 'ai',
        templateId: string,
        templateVersion: string,
      }
    ]
  }`,
});

const generatePersonalizedTasksFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedTasksFlow',
    inputSchema: GeneratePersonalizedTasksInputSchema,
    outputSchema: GeneratePersonalizedTasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
