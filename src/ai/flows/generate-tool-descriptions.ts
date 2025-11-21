'use server';

/**
 * @fileOverview A flow to generate descriptions for cybersecurity tools using AI.
 *
 * - generateToolDescription - A function that generates a description for a given cybersecurity tool.
 * - GenerateToolDescriptionInput - The input type for the generateToolDescription function.
 * - GenerateToolDescriptionOutput - The return type for the generateToolDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateToolDescriptionInputSchema = z.object({
  toolName: z.string().describe('The name of the cybersecurity tool.'),
});
export type GenerateToolDescriptionInput = z.infer<
  typeof GenerateToolDescriptionInputSchema
>;

const GenerateToolDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A detailed description of the cybersecurity tool.'),
});
export type GenerateToolDescriptionOutput = z.infer<
  typeof GenerateToolDescriptionOutputSchema
>;

export async function generateToolDescription(
  input: GenerateToolDescriptionInput
): Promise<GenerateToolDescriptionOutput> {
  return generateToolDescriptionFlow(input);
}

const generateToolDescriptionPrompt = ai.definePrompt({
  name: 'generateToolDescriptionPrompt',
  input: {schema: GenerateToolDescriptionInputSchema},
  output: {schema: GenerateToolDescriptionOutputSchema},
  prompt: `You are an expert in cybersecurity tools. Generate a detailed description for the following tool:

Tool Name: {{{toolName}}}

Description:`,
});

const generateToolDescriptionFlow = ai.defineFlow(
  {
    name: 'generateToolDescriptionFlow',
    inputSchema: GenerateToolDescriptionInputSchema,
    outputSchema: GenerateToolDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateToolDescriptionPrompt(input);
    return output!;
  }
);
