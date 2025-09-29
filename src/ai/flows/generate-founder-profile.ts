'use server';
/**
 * @fileOverview An AI agent for generating a founder's profile from a submission.
 *
 * - generateFounderProfile - A function that handles the profile generation process.
 * - GenerateFounderProfileInput - The input type for the generateFounderProfile function.
 * - GenerateFounderProfileOutput - The return type for the generateFounderProfile function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateFounderProfileInputSchema = z.object({
  submissionDetails: z
    .string()
    .describe(
      'The full text of the venture submission, including the founder\'s background, the problem, solution, and any other relevant details.'
    ),
});
export type GenerateFounderProfileInput = z.infer<
  typeof GenerateFounderProfileInputSchema
>;

const FounderProfileSchema = z.object({
    keySkills: z
      .array(z.string())
      .describe('A list of 3-5 of the founder\'s most relevant skills based on their submission.'),
    experience: z
      .array(z.string())
      .describe(
        'A list of 2-3 of the founder\'s key past experiences or accomplishments.'
      ),
    personalityTraits: z
      .array(z.string())
      .describe('A list of 3 key personality traits that can be inferred from the submission.'),
    profileSummary: z
      .string()
      _or_
      .describe(
        'A one-paragraph summary of the founder\'s professional profile and potential.'
      ),
  });

const GenerateFounderProfileOutputSchema = z.object({
  founderProfile: FounderProfileSchema
});
export type GenerateFounderProfileOutput = z.infer<
  typeof GenerateFounderProfileOutputSchema
>;

export async function generateFounderProfile(
  input: GenerateFounderProfileInput
): Promise<GenerateFounderProfileOutput> {
  return generateFounderProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFounderProfilePrompt',
  input: { schema: GenerateFounderProfileInputSchema },
  output: { schema: GenerateFounderProfileOutputSchema },
  prompt: `You are an expert venture capital analyst specializing in talent assessment. Your task is to create a detailed professional profile of a founder based on their venture submission.

**Venture Submission:**
"{{{submissionDetails}}}"

Based on the submission, infer the founder's profile. Focus on their skills, experience, and character traits that are evident from how they describe the problem, their solution, and their background.

1.  **Key Skills:** List the 3-5 most critical hard and soft skills you can identify.
2.  **Experience:** Describe 2-3 specific types of past experiences that seem relevant.
3.  **Personality Traits:** List 3 personality traits that you can infer from their writing and ideas.
4.  **Profile Summary:** Write a concise, one-paragraph summary of this founder as a potential operator.

Return the full profile in the required JSON format.`,
});

const generateFounderProfileFlow = ai.defineFlow(
  {
    name: 'generateFounderProfileFlow',
    inputSchema: GenerateFounderProfileInputSchema,
    outputSchema: GenerateFounderProfileOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
