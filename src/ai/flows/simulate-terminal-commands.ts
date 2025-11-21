'use server';

/**
 * @fileOverview This file defines a Genkit flow for simulating terminal commands and providing explanations.
 *
 * simulateTerminalCommand - An async function that takes a command as input and returns an AI-generated explanation of what the command would do.
 * SimulateTerminalCommandInput - The input type for the simulateTerminalCommand function, which is a string representing the command.
 * SimulateTerminalCommandOutput - The output type for the simulateTerminalCommand function, which is a string containing the AI-generated explanation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateTerminalCommandInputSchema = z.string().describe('The command to simulate.');
export type SimulateTerminalCommandInput = z.infer<typeof SimulateTerminalCommandInputSchema>;

const SimulateTerminalCommandOutputSchema = z.string().describe('An explanation of what the command would do.');
export type SimulateTerminalCommandOutput = z.infer<typeof SimulateTerminalCommandOutputSchema>;

export async function simulateTerminalCommand(command: SimulateTerminalCommandInput): Promise<SimulateTerminalCommandOutput> {
  return simulateTerminalCommandFlow(command);
}

const simulateTerminalCommandPrompt = ai.definePrompt({
  name: 'simulateTerminalCommandPrompt',
  input: {schema: SimulateTerminalCommandInputSchema},
  output: {schema: SimulateTerminalCommandOutputSchema},
  prompt: `You are a cybersecurity expert explaining terminal commands to students.
  Explain what the following command would do if executed in a Linux terminal. Be concise and avoid technical jargon.
  Command: {{{command}}}`,
});

const simulateTerminalCommandFlow = ai.defineFlow(
  {
    name: 'simulateTerminalCommandFlow',
    inputSchema: SimulateTerminalCommandInputSchema,
    outputSchema: SimulateTerminalCommandOutputSchema,
  },
  async input => {
    const {text} = await simulateTerminalCommandPrompt(input);
    return text!;
  }
);
