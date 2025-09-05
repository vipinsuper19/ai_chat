'use server';
/**
 * @fileOverview Summarizes the chat history between the user and Eva AI.
 *
 * - summarizeChatHistory - A function that takes chat history as input and returns a summary.
 * - SummarizeChatHistoryInput - The input type for the summarizeChatHistory function.
 * - SummarizeChatHistoryOutput - The return type for the summarizeChatHistory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeChatHistoryInputSchema = z.object({
    chatHistory: z.string().describe('The complete chat history between the user and Eva AI.'),
});
export type SummarizeChatHistoryInput = z.infer<typeof SummarizeChatHistoryInputSchema>;

const SummarizeChatHistoryOutputSchema = z.object({
    summary: z.string().describe('A concise summary of the chat history.'),
});
export type SummarizeChatHistoryOutput = z.infer<typeof SummarizeChatHistoryOutputSchema>;

export async function summarizeChatHistory(input: SummarizeChatHistoryInput): Promise<SummarizeChatHistoryOutput> {
    return summarizeChatHistoryFlow(input);
}

const prompt = ai.definePrompt({
    name: 'summarizeChatHistoryPrompt',
    input: { schema: SummarizeChatHistoryInputSchema },
    output: { schema: SummarizeChatHistoryOutputSchema },
    prompt: `You are an AI assistant summarizing a conversation between a user and Eva AI. Please provide a concise summary of the following chat history:\n\n{{{chatHistory}}}\n\nSummary: `,
});

const summarizeChatHistoryFlow = ai.defineFlow(
    {
        name: 'summarizeChatHistoryFlow',
        inputSchema: SummarizeChatHistoryInputSchema,
        outputSchema: SummarizeChatHistoryOutputSchema,
    },
    async input => {
        const { output } = await prompt(input);
        return output!;
    }
);
