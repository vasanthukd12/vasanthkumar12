// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview A flow to generate creative writing prompts for ideas based on provided hashtags.
 *
 * - generateIdeaPrompts - A function that generates creative writing prompts for ideas.
 * - GenerateIdeaPromptsInput - The input type for the generateIdeaPrompts function.
 * - GenerateIdeaPromptsOutput - The return type for the generateIdeaPrompts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateIdeaPromptsInputSchema = z.object({
  hashtags: z
    .string()
    .describe('Comma-separated list of hashtags to provide context for idea generation.'),
});
export type GenerateIdeaPromptsInput = z.infer<typeof GenerateIdeaPromptsInputSchema>;

const GenerateIdeaPromptsOutputSchema = z.object({
  prompts: z
    .array(z.string())
    .describe('An array of creative writing prompts generated based on the input hashtags.'),
});
export type GenerateIdeaPromptsOutput = z.infer<typeof GenerateIdeaPromptsOutputSchema>;

export async function generateIdeaPrompts(input: GenerateIdeaPromptsInput): Promise<GenerateIdeaPromptsOutput> {
  return generateIdeaPromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateIdeaPromptsPrompt',
  input: {schema: GenerateIdeaPromptsInputSchema},
  output: {schema: GenerateIdeaPromptsOutputSchema},
  prompt: `You are a creative writing assistant. Generate three creative writing prompts based on the following hashtags: {{{hashtags}}}. Return the prompts as an array.

Prompts:`,
});

const generateIdeaPromptsFlow = ai.defineFlow(
  {
    name: 'generateIdeaPromptsFlow',
    inputSchema: GenerateIdeaPromptsInputSchema,
    outputSchema: GenerateIdeaPromptsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
