'use server';
/**
 * @fileOverview An AI agent for analyzing venture submissions.
 *
 * - analyzeSubmission - A function that handles the submission analysis process.
 * - AnalyzeSubmissionInput - The input type for the analyzeSubmission function.
 * - AnalyzeSubmissionOutput - The return type for the analyzeSubmission function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeSubmissionInputSchema = z.object({
  submissionDetails: z
    .string()
    .describe('The details of the submission, like company name, pitch, and problem.'),
  investorMandate: z
    .string()
    .describe("The investor's investment mandate or thesis."),
});
export type AnalyzeSubmissionInput = z.infer<
  typeof AnalyzeSubmissionInputSchema
>;

const AnalyzeSubmissionOutputSchema = z.object({
  marketAnalysis: z.object({
    competitors: z
      .array(z.string())
      .describe('A list of key local or direct competitors.'),
    marketSaturation: z
      .string()
      .describe(
        'A brief analysis (Low, Medium, High) of market saturation.'
      ),
    tam: z
      .string()
      .describe('A rough, high-level estimate of the Total Addressable Market (TAM).'),
  }),
  mandateFit: z.object({
    matchPercentage: z
      .number()
      .describe(
        'A percentage score of how well the submission fits the investor mandate.'
      ),
    rationale: z
      .string()
      .describe('A brief rationale for the mandate fit score.'),
  }),
});
export type AnalyzeSubmissionOutput = z.infer<
  typeof AnalyzeSubmissionOutputSchema
>;

export async function analyzeSubmission(
  input: AnalyzeSubmissionInput
): Promise<AnalyzeSubmissionOutput> {
  return analyzeSubmissionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSubmissionPrompt',
  input: { schema: AnalyzeSubmissionInputSchema },
  output: { schema: AnalyzeSubmissionOutputSchema },
  prompt: `You are an expert venture capital analyst. Your job is to provide a quick, high-level analysis of a new venture submission based on the investor's mandate.

**Investor Mandate:**
"{{{investorMandate}}}"

**Submission Details:**
"{{{submissionDetails}}}"

Based on the information provided, perform the following analysis. For market data, use your general knowledge to provide high-level estimates. Do not use external tools.

1.  **Market Analysis:**
    *   Identify 3-5 potential competitors.
    *   Estimate the market saturation (Low, Medium, High).
    *   Provide a rough, back-of-the-envelope TAM estimate (e.g., "$10M", "$500M-$1B").

2.  **Mandate Fit:**
    *   Score the submission's alignment with the investor mandate on a scale of 0 to 100.
    *   Provide a one-sentence rationale for your score.

Return the full analysis in the required JSON format.`,
});

const analyzeSubmissionFlow = ai.defineFlow(
  {
    name: 'analyzeSubmissionFlow',
    inputSchema: AnalyzeSubmissionInputSchema,
    outputSchema: AnalyzeSubmissionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
