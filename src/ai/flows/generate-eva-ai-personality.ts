'use server';
/**
 * @fileOverview An AI agent for generating Eva AI's personality traits.
 *
 * - generateEvaAIPersonality - A function that handles the generation of Eva AI's personality.
 * - GenerateEvaAIPersonalityInput - The input type for the generateEvaAIPersonality function.
 * - GenerateEvaAIPersonalityOutput - The return type for the generateEvaAIPersonality function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateEvaAIPersonalityInputSchema = z.object({
    personalityTraits: z
        .string()
        .describe(
            'A comma separated list of personality traits for Eva AI, e.g. funny, romantic, caring.'
        ),
});
export type GenerateEvaAIPersonalityInput = z.infer<
    typeof GenerateEvaAIPersonalityInputSchema
>;

const GenerateEvaAIPersonalityOutputSchema = z.object({
    personalityDescription: z
        .string()
        .describe('A detailed description of Eva AI\s personality.'),
});
export type GenerateEvaAIPersonalityOutput = z.infer<
    typeof GenerateEvaAIPersonalityOutputSchema
>;

export async function generateEvaAIPersonality(
    input: GenerateEvaAIPersonalityInput
): Promise<GenerateEvaAIPersonalityOutput> {
    return generateEvaAIPersonalityFlow(input);
}

const prompt = ai.definePrompt({
    name: 'generateEvaAIPersonalityPrompt',
    input: { schema: GenerateEvaAIPersonalityInputSchema },
    output: { schema: GenerateEvaAIPersonalityOutputSchema },
    prompt: `You are an AI that specializes in creating personalities for virtual AI companions.

You will use the provided traits to create a detailed personality description.

Traits: {{{personalityTraits}}}

Personality Description:`,
});

const generateEvaAIPersonalityFlow = ai.defineFlow(
    {
        name: 'generateEvaAIPersonalityFlow',
        inputSchema: GenerateEvaAIPersonalityInputSchema,
        outputSchema: GenerateEvaAIPersonalityOutputSchema,
    },
    async input => {
        const { output } = await prompt(input);
        return output!;
    }
);
