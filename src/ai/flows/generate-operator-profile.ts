'use server';
/**
 * @fileOverview An AI agent for generating an ideal operator profile for a venture idea.
 *
 * - generateOperatorProfile - A function that handles the profile generation process.
 * - GenerateOperatorProfileInput - The input type for the generateOperatorProfile function.
 * - GenerateOperatorProfileOutput - The return type for the generateOperatorProfile function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateOperatorProfileInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A description of the venture idea or project.'),
});
export type GenerateOperatorProfileInput = z.infer<
  typeof GenerateOperatorProfileInputSchema
>;

const GenerateOperatorProfileOutputSchema = z.object({
  idealOperatorProfile: z.object({
    keySkills: z
      .array(z.string())
      .describe('A list of 3-5 essential skills for the operator.'),
    experience: z
      .array(z.string())
      .describe(
        'A list of 2-3 key past experiences or accomplishments to look for.'
      ),
    personalityTraits: z
      .array(z.string())
      .describe('A list of 3 key personality traits for this role.'),
    profileSummary: z
      .string()
      .describe(
        'A one-paragraph summary of the ideal operator candidate.'
      ),
  }),
});
export type GenerateOperatorProfileOutput = z.infer<
  typeof GenerateOperatorProfileOutputSchema
>;

export async function generateOperatorProfile(
  input: GenerateOperatorProfileInput
): Promise<GenerateOperatorProfileOutput> {
  return generateOperatorProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOperatorProfilePrompt',
  input: { schema: GenerateOperatorProfileInputSchema },
  output: { schema: GenerateOperatorProfileOutputSchema },
  prompt: `You are an expert executive recruiter and venture capital strategist. Your task is to create a profile for the ideal operator to lead a new venture.

**Venture Idea:**
"{{{projectDescription}}}"

Based on this idea, define the ideal operator profile. Be specific and focus on what is essential for the success of this particular venture.

1.  **Key Skills:** List the 3-5 most critical hard and soft skills.
2.  **Experience:** Describe 2-3 specific types of past roles or accomplishments that would be highly relevant.
3.  **Personality Traits:** List 3 personality traits crucial for this venture's stage and industry.
4.  **Profile Summary:** Write a concise, one-paragraph summary of this ideal candidate.

Return the full profile in the required JSON format.`,
});

const generateOperatorProfileFlow = ai.defineFlow(
  {
    name: 'generateOperatorProfileFlow',
    inputSchema: GenerateOperatorProfileInputSchema,
    outputSchema: GenerateOperatorProfileOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
