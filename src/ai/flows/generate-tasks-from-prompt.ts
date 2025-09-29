'use server';
/**
 * @fileOverview A task generation AI agent.
 *
 * - generateTasksFromPrompt - A function that handles the task generation process.
 * - GenerateTasksFromPromptInput - The input type for the generateTasksFromPrompt function.
 * - GenerateTasksFromPromptOutput - The return type for the generateTasksFromPrompt function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateTasksFromPromptInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A description of the project to generate tasks for.'),
});
export type GenerateTasksFromPromptInput = z.infer<
  typeof GenerateTasksFromPromptInputSchema
>;

const GenerateTasksFromPromptOutputSchema = z.object({
  tasks: z.array(
    z.object({
      taskName: z.string().describe('The name of the task.'),
      assignee: z.string().describe('Who the task is assigned to.'),
      deadline: z.string().describe('The deadline for the task in YYYY-MM-DD format.'),
    })
  ),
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
  input: { schema: GenerateTasksFromPromptInputSchema },
  output: { schema: GenerateTasksFromPromptOutputSchema },
  prompt: `You are a project manager. Based on the following project description, please generate a list of tasks with assignees and deadlines.

Ensure all deadlines are in the YYYY-MM-DD format.

Project Description:
{{{projectDescription}}}`,
});

const generateTasksFromPromptFlow = ai.defineFlow(
    {
        name: 'generateTasksFromPromptFlow',
        inputSchema: GenerateTasksFromPromptInputSchema,
        outputSchema: GenerateTasksFrom-PromptOutputSchema,
    },
    async (input) => {
        const { output } = await prompt(input);
        return output!;
    }
);
