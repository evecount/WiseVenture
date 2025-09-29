'use server';

/**
 * @fileOverview Generates a list of actionable tasks with suggested deadlines and assignees from a high-level project description.
 *
 * - generateTasksFromPrompt - A function that takes a project description and returns a list of tasks.
 * - GenerateTasksFromPromptInput - The input type for the generateTasksFromPrompt function.
 * - GenerateTasksFromPromptOutput - The return type for the generateTasksFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTasksFromPromptInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A high-level description of the project.'),
});
export type GenerateTasksFromPromptInput = z.infer<
  typeof GenerateTasksFromPromptInputSchema
>;

const GenerateTasksFromPromptOutputSchema = z.object({
  tasks: z.array(
    z.object({
      taskName: z.string().describe('The name of the task.'),
      deadline: z.string().describe('The suggested deadline for the task.'),
      assignee: z.string().describe('The suggested assignee for the task.'),
    })
  ).
  describe('A list of actionable tasks with suggested deadlines and assignees.'),
});
export type GenerateTasksFromPromptOutput = z.infer<
  typeof GenerateTasksFromPromptOutputSchema
>;

export async function generateTasksFromPrompt(
  input: GenerateTasksFromPromptInput
): Promise<GenerateTasksFromPromptOutput> {
  return generateTasksFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTasksFromPromptPrompt',
  input: {schema: GenerateTasksFromPromptInputSchema},
  output: {schema: GenerateTasksFromPromptOutputSchema},
  prompt: `You are a project management assistant. Given a high-level description of a project, you will generate a list of actionable tasks with suggested deadlines and assignees.

Project Description: {{{projectDescription}}}

Tasks:`, // Fixed: Added 'Tasks:' to ensure the prompt expects a list of tasks.
});

const generateTasksFromPromptFlow = ai.defineFlow(
  {
    name: 'generateTasksFromPromptFlow',
    inputSchema: GenerateTasksFromPromptInputSchema,
    outputSchema: GenerateTasksFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
