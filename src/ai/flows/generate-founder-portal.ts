'use server';
/**
 * @fileOverview An AI agent for generating a secure founder portal.
 *
 * - generateFounderPortal - A function that creates a unique portal for a founder.
 * - GenerateFounderPortalInput - The input type for the function.
 * - GenerateFounderPortalOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { v4 as uuidv4 } from 'uuid';
import { doc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const GenerateFounderPortalInputSchema = z.object({
  opportunityId: z.string().describe('The ID of the opportunity to create a portal for.'),
  founderName: z.string().describe("The name of the founder."),
});
export type GenerateFounderPortalInput = z.infer<typeof GenerateFounderPortalInputSchema>;

const GenerateFounderPortalOutputSchema = z.object({
  portalUrl: z.string().describe('The unique URL for the founder portal.'),
  accessKey: z.string().describe('The secure key for the founder to access the portal.'),
});
export type GenerateFounderPortalOutput = z.infer<typeof GenerateFounderPortalOutputSchema>;

export async function generateFounderPortal(
  input: GenerateFounderPortalInput
): Promise<GenerateFounderPortalOutput> {
  return generateFounderPortalFlow(input);
}

const generateFounderPortalFlow = ai.defineFlow(
  {
    name: 'generateFounderPortalFlow',
    inputSchema: GenerateFounderPortalInputSchema,
    outputSchema: GenerateFounderPortalOutputSchema,
  },
  async (input) => {
    // In a real application, you'd use a more secure method for tokens.
    // For this prototype, a UUID is sufficient to create a unique, non-guessable URL.
    const accessKey = uuidv4();
    const portalUrl = `/portal/${input.opportunityId}?key=${accessKey}`;

    // Store the access key in the opportunity document itself.
    const opportunityRef = doc(db, 'opportunities', input.opportunityId);
    await updateDoc(opportunityRef, {
        founderName: input.founderName,
        accessKey: accessKey,
    });
    
    // Also store in a separate collection for easy lookup/verification
    const portalRef = doc(db, 'portals', input.opportunityId);
    await setDoc(portalRef, {
        opportunityId: input.opportunityId,
        founderName: input.founderName,
        accessKey: accessKey,
        createdAt: new Date(),
    }, { merge: true });

    return {
      portalUrl,
      accessKey,
    };
  }
);
