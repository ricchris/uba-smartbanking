'use server';

/**
 * @fileOverview A simple Genkit flow to generate a personalized greeting.
 *
 * - generateGreeting - Generates a greeting.
 * - GreetingInput - The input type for the generateGreeting function.
 * - GreetingOutput - The return type for the generateGreeting function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GreetingInputSchema = z.object({
  name: z.string().describe('The name of the person to greet.'),
});
export type GreetingInput = z.infer<typeof GreetingInputSchema>;

const GreetingOutputSchema = z.object({
  greeting: z.string().describe('A friendly and personalized greeting.'),
});
export type GreetingOutput = z.infer<typeof GreetingOutputSchema>;

export async function generateGreeting(
  input: GreetingInput
): Promise<GreetingOutput> {
  return generateGreetingFlow(input);
}

const greetingPrompt = ai.definePrompt({
  name: 'greetingPrompt',
  input: { schema: GreetingInputSchema },
  output: { schema: GreetingOutputSchema },
  prompt: `Generate a short, friendly, and welcoming greeting for a user named {{{name}}} who is logging into their banking app. Be creative and vary the greetings. Examples: "Hello, {{{name}}}!", "Welcome back, {{{name}}}!", "Good to see you, {{{name}}}!".`,
});

const generateGreetingFlow = ai.defineFlow(
  {
    name: 'generateGreetingFlow',
    inputSchema: GreetingInputSchema,
    outputSchema: GreetingOutputSchema,
  },
  async (input) => {
    const { output } = await greetingPrompt(input);
    return output!;
  }
);
