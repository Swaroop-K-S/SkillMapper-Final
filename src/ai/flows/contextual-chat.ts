'use server';
/**
 * @fileOverview A contextual chatbot flow for the Gemini Assistant.
 *
 * - contextualChat - A function that handles a chat message with a given system context.
 * - ContextualChatInput - The input type for the contextualChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualChatInputSchema = z.object({
  systemPrompt: z.string().describe('The system prompt to set the context for the AI.'),
  message: z.string().describe('The user\'s message.'),
});
export type ContextualChatInput = z.infer<typeof ContextualChatInputSchema>;


export async function contextualChat(input: ContextualChatInput) {
    const { stream } = ai.generateStream({
        prompt: input.message,
        history: [{role: 'system', content: input.systemPrompt}],
    });

    return stream;
}
