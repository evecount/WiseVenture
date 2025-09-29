'use server';
/**
 * @fileOverview Generates an email body from founder interest form data.
 *
 * - generateInterestEmail - A function that takes founder details and returns a formatted email string.
 * - GenerateInterestEmailInput - The input type for the function.
 * - GenerateInterestEmailOutput - The return type for the function (a simple string).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateInterestEmailInputSchema = z.object({
  name: z.string().describe("The founder's full name."),
  email: z.string().describe("The founder's email address."),
  companyName: z.string().optional().describe('The name of the company.'),
  website: z.string().optional().describe('The company website.'),
  pitch: z.string().describe('The founder\'s elevator pitch.'),
});
export type GenerateInterestEmailInput = z.infer<typeof GenerateInterestEmailInputSchema>;

export type GenerateInterestEmailOutput = string;

export async function generateInterestEmail(
  input: GenerateInterestEmailInput
): Promise<GenerateInterestEmailOutput> {
  return generateInterestEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInterestEmailPrompt',
  input: { schema: GenerateInterestEmailInputSchema },
  output: { schema: z.string() },
  prompt: `You are an assistant to an angel investor. A potential founder has submitted their interest through a form. Your task is to format this information into a clean, professional email body.

Do not add a subject line.

The email should be structured as follows:

- A clear heading: "New Founder Interest Submission"
- The founder's details clearly listed.
- The elevator pitch presented clearly under its own heading.

Here is the information submitted by the founder:

Founder Name: {{{name}}}
Founder Email: {{{email}}}
Company Name: {{{companyName}}}
Website: {{{website}}}
Elevator Pitch:
{{{pitch}}}
`,
});

const generateInterestEmailFlow = ai.defineFlow(
  {
    name: 'generateInterestEmailFlow',
    inputSchema: GenerateInterestEmailInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
