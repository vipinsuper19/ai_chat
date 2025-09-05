'use server';

/**
 * @fileOverview A contextual AI assistance flow that allows Eva AI to provide external information in its responses when appropriate.
 *
 * - contextualAIAssistance - A function that handles the contextual AI assistance process.
 * - ContextualAIAssistanceInput - The input type for the contextualAIAssistance function.
 * - ContextualAIAssistanceOutput - The return type for the contextualAIAssistance function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ContextualAIAssistanceInputSchema = z.object({
    query: z.string().describe('The user query or message.'),
});
export type ContextualAIAssistanceInput = z.infer<typeof ContextualAIAssistanceInputSchema>;

const ContextualAIAssistanceOutputSchema = z.object({
    response: z.string().describe('The AI assistant response.'),
});
export type ContextualAIAssistanceOutput = z.infer<typeof ContextualAIAssistanceOutputSchema>;

export async function contextualAIAssistance(input: ContextualAIAssistanceInput): Promise<ContextualAIAssistanceOutput> {
    return contextualAIAssistanceFlow(input);
}

const getExternalInformation = ai.defineTool(
    {
        name: 'getExternalInformation',
        description: 'Retrieves external information based on the user query. Use this tool when the user asks a question that requires external data or knowledge.',
        inputSchema: z.object({
            query: z.string().describe('The query to use for retrieving external information.'),
        }),
        outputSchema: z.string().describe('The external information retrieved.'),
    },
    async (input) => {
        // Placeholder implementation for retrieving external information.
        // In a real application, this would call an external API or database.
        return `External information for query: ${input.query}`;
    }
);

const contextualAIAssistancePrompt = ai.definePrompt({
    name: 'contextualAIAssistancePrompt',
    tools: [getExternalInformation],
    input: { schema: ContextualAIAssistanceInputSchema },
    output: { schema: ContextualAIAssistanceOutputSchema },
    prompt: `You are Eva AI, a virtual AI companion. Your goal is to provide helpful and engaging responses to the user.

  If the user's query requires external information, use the getExternalInformation tool to retrieve the information and incorporate it into your response. Otherwise, respond directly without using the tool.

  User query: {{{query}}}
  `,
});

const contextualAIAssistanceFlow = ai.defineFlow(
    {
        name: 'contextualAIAssistanceFlow',
        inputSchema: ContextualAIAssistanceInputSchema,
        outputSchema: ContextualAIAssistanceOutputSchema,
    },
    async input => {
        const { output } = await contextualAIAssistancePrompt(input);
        return output!;
    }
);
