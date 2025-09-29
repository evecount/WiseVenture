'use server';
/**
 * @fileOverview An AI agent for scheduling meetings and preparing founder alerts.
 *
 * - scheduleMeetingAndAlertFounder - A function that saves a meeting and retrieves the founder portal link.
 * - ScheduleMeetingInput - The input type for the function.
 * - ScheduleMeetingOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { addDoc, collection, doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const ScheduleMeetingInputSchema = z.object({
  opportunityId: z.string().describe('The ID of the opportunity the meeting is for.'),
  title: z.string().describe('The title of the meeting.'),
  date: z.date().describe('The date of the meeting.'),
  time: z.string().describe('The time of the meeting.'),
  attendees: z.array(z.object({ name: z.string() })).describe('A list of attendees.'),
});
export type ScheduleMeetingInput = z.infer<typeof ScheduleMeetingInputSchema>;

export const ScheduleMeetingOutputSchema = z.object({
  meetingId: z.string().describe('The ID of the newly created meeting document.'),
  portalUrl: z.string().optional().describe('The founder portal URL, if it exists.'),
  founderName: z.string().optional().describe("The founder's name, if available."),
});
export type ScheduleMeetingOutput = z.infer<typeof ScheduleMeetingOutputSchema>;

export async function scheduleMeetingAndAlertFounder(
  input: ScheduleMeetingInput
): Promise<ScheduleMeetingOutput> {
  return scheduleMeetingFlow(input);
}

const scheduleMeetingFlow = ai.defineFlow(
  {
    name: 'scheduleMeetingAndAlertFounderFlow',
    inputSchema: ScheduleMeetingInputSchema,
    outputSchema: ScheduleMeetingOutputSchema,
  },
  async (input) => {
    // 1. Save the meeting to Firestore
    const meetingRef = await addDoc(collection(db, 'meetings'), {
      opportunityId: input.opportunityId,
      title: input.title,
      date: input.date,
      time: input.time,
      attendees: input.attendees.map(a => a.name),
      createdAt: new Date(),
    });

    // 2. Retrieve the opportunity to get portal details
    const opportunityRef = doc(db, 'opportunities', input.opportunityId);
    const opportunitySnap = await getDoc(opportunityRef);

    if (!opportunitySnap.exists()) {
      // Should not happen if UI is working correctly, but good to handle.
      return { meetingId: meetingRef.id };
    }

    const opportunityData = opportunitySnap.data();
    const accessKey = opportunityData.accessKey;
    const founderName = opportunityData.founderName;

    let portalUrl: string | undefined;
    if (accessKey) {
      // In a real app, you'd get the base URL from environment variables
      const origin = 'http://localhost:9002'; 
      portalUrl = `${origin}/portal/${input.opportunityId}?key=${accessKey}`;
    }

    return {
      meetingId: meetingRef.id,
      portalUrl: portalUrl,
      founderName: founderName,
    };
  }
);
