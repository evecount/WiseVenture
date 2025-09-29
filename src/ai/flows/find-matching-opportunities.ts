'use server';
/**
 * @fileOverview An AI agent for matching founders to venture opportunities.
 *
 * - findMatchingOpportunities - A function that orchestrates the matching process.
 * - FindMatchingOpportunitiesInput - The input type for the function.
 * - FindMatchingOpportunitiesOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import {
  generateFounderProfile,
  type GenerateFounderProfileOutput,
} from './generate-founder-profile';
import {
  generateOperatorProfile,
  type GenerateOperatorProfileOutput,
} from './generate-operator-profile';

// Define the structure for an opportunity
const OpportunitySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
});

const FindMatchingOpportunitiesInputSchema = z.object({
  submissionDetails: z.string().describe("The founder's submission text."),
  opportunities: z
    .array(OpportunitySchema)
    .describe('A list of available venture opportunities.'),
});
export type FindMatchingOpportunitiesInput = z.infer<
  typeof FindMatchingOpportunitiesInputSchema
>;

const MatchSchema = z.object({
  opportunityId: z.string().describe('The ID of the matched opportunity.'),
  opportunityName: z.string().describe('The name of the matched opportunity.'),
  matchScore: z
    .number()
    .describe(
      'A score from 0 to 100 indicating the strength of the match.'
    ),
  rationale: z
    .string()
    .describe('A brief rationale for why this founder is a good match.'),
});

const FindMatchingOpportunitiesOutputSchema = z.object({
  matches: z
    .array(MatchSchema)
    .describe(
      'A ranked list of the top 3 matching opportunities for the founder.'
    ),
});
export type FindMatchingOpportunitiesOutput = z.infer<
  typeof FindMatchingOpportunitiesOutputSchema
>;

// Main exported function
export async function findMatchingOpportunities(
  input: FindMatchingOpportunitiesInput
): Promise<FindMatchingOpportunitiesOutput> {
  return findMatchingOpportunitiesFlow(input);
}

// Define the final matching prompt
const matchingPrompt = ai.definePrompt({
  name: 'matchFounderToOpportunitiesPrompt',
  input: {
    schema: z.object({
      founderProfile: z.any(),
      opportunityProfiles: z.any(),
    }),
  },
  output: { schema: FindMatchingOpportunitiesOutputSchema },
  prompt: `You are an expert executive recruiter. Your job is to match a founder to a list of venture opportunities.

**Founder's Profile:**
{{{json founderProfile}}}

**Ideal Operator Profiles for Opportunities:**
{{{json opportunityProfiles}}}

Based on the profiles, identify the top 3 best-matching opportunities for this founder. For each match, provide a score from 0-100 and a one-sentence rationale. The score should reflect how well the founder's skills and experience align with the ideal operator profile for the opportunity.

Return the results in the required JSON format.
`,
});

const findMatchingOpportunitiesFlow = ai.defineFlow(
  {
    name: 'findMatchingOpportunitiesFlow',
    inputSchema: FindMatchingOpportunitiesInputSchema,
    outputSchema: FindMatchingOpportunitiesOutputSchema,
  },
  async (input) => {
    // 1. Generate the founder's profile from the submission.
    const founderProfile = await generateFounderProfile({
      submissionDetails: input.submissionDetails,
    });

    // 2. Generate the ideal operator profile for each opportunity in parallel.
    const opportunityProfiles = await Promise.all(
      input.opportunities.map(async (opp) => {
        const profile = await generateOperatorProfile({
          projectDescription: opp.description,
        });
        return {
          opportunityId: opp.id,
          opportunityName: opp.name,
          profile: profile.idealOperatorProfile,
        };
      })
    );

    // 3. Run the final matching prompt.
    const { output } = await matchingPrompt({
      founderProfile: founderProfile.founderProfile,
      opportunityProfiles: opportunityProfiles,
    });

    return output!;
  }
);
