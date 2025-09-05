'use server';

/**
 * @fileOverview Implements the Genkit flow for incorporating voice tone and speaking style in voice chat replies.
 *
 * - generateVoiceTone - A function that handles the generation of voice tones and speaking styles.
 * - GenerateVoiceToneInput - The input type for the generateVoiceTone function.
 * - GenerateVoiceToneOutput - The return type for the generateVoiceTone function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateVoiceToneInputSchema = z.object({
    query: z.string().describe('The user input text.'),
    voiceTone: z.string().describe('The desired voice tone for the AI Girl (e.g., cheerful, serious, calm).'),
    speakingStyle: z.string().describe('The desired speaking style for the AI Girl (e.g., formal, informal, fast, slow).'),
});
export type GenerateVoiceToneInput = z.infer<typeof GenerateVoiceToneInputSchema>;

const GenerateVoiceToneOutputSchema = z.object({
    response: z.string().describe('The AI Girl\'s response, incorporating the specified voice tone and speaking style.'),
});
export type GenerateVoiceToneOutput = z.infer<typeof GenerateVoiceToneOutputSchema>;

export async function generateVoiceTone(input: GenerateVoiceToneInput): Promise<GenerateVoiceToneOutput> {
    return generateVoiceToneFlow(input);
}

const prompt = ai.definePrompt({
    name: 'generateVoiceTonePrompt',
    input: { schema: GenerateVoiceToneInputSchema },
    output: { schema: GenerateVoiceToneOutputSchema },
    prompt: `You are an AI Girl named Eva, designed to provide engaging and personalized conversations.

  The user has requested that you respond with a specific voice tone and speaking style.

  Voice Tone: {{{voiceTone}}}
  Speaking Style: {{{speakingStyle}}}

  Based on the user's input, generate a response that reflects the specified voice tone and speaking style.

  User Input: {{{query}}}

  Your Response:`,
});

const generateVoiceToneFlow = ai.defineFlow(
    {
        name: 'generateVoiceToneFlow',
        inputSchema: GenerateVoiceToneInputSchema,
        outputSchema: GenerateVoiceToneOutputSchema,
    },
    async input => {
        const { output } = await prompt(input);
        return { response: output!.response };
    }
);
