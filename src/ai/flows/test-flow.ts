'use server';
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ContextualAIAssistanceInputSchema = z.object({
    query: z.string().describe('The user query or message.'),
});

const ContextualAIAssistanceOutputSchema = z.object({
    response: z.string().describe('The AI assistant response.'),
});

// export async function contextualAIAssistance(input: ContextualAIAssistanceInput): Promise<ContextualAIAssistanceOutput> {
//     return contextualAIAssistanceFlow(input);
// }

export const contextualAIAssistance = ai.defineFlow(
    {
        name: 'contextualAIAssistanceFlow',
        inputSchema: ContextualAIAssistanceInputSchema,
        outputSchema: ContextualAIAssistanceOutputSchema,
    },
    async input => {
        // Create a prompt based on the input
        const prompt = `You are Eva AI, a virtual AI companion. Your goal is to provide helpful and engaging responses to the user.

  If the user's query requires external information, use the getExternalInformation tool to retrieve the information and incorporate it into your response. Otherwise, respond directly without using the tool.

  User query: ${input.query}`;

        // Generate structured recipe data using the same schema
        const { output } = await ai.generate({
            prompt,
            output: { schema: ContextualAIAssistanceOutputSchema },
        });

        if (!output) throw new Error('Failed to generate recipe');

        return output;
    }
);