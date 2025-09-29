import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-documents.ts';
import '@/ai/flows/generate-tasks-from-prompt.ts';
import '@/ai/flows/analyze-submission.ts';
import '@/ai/flows/generate-operator-profile.ts';
