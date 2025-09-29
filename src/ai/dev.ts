import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-documents.ts';
import '@/ai/flows/generate-tasks-from-prompt.ts';
import '@/ai/flows/analyze-submission.ts';
import '@/ai/flows/generate-operator-profile.ts';
import '@/ai/flows/generate-founder-profile.ts';
import '@/ai/flows/find-matching-opportunities.ts';
import '@/ai/flows/generate-founder-portal.ts';
import '@/ai/flows/schedule-meeting.ts';
