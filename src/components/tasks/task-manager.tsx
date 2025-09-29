'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateTasksFromPrompt, type GenerateTasksFromPromptOutput } from '@/ai/flows/generate-tasks-from-prompt';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import { getOpportunities } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  opportunityId: z.string().min(1, 'Please select an opportunity.'),
  projectDescription: z.string().min(10, 'Please provide a more detailed project description.'),
});

type Task = GenerateTasksFromPromptOutput['tasks'][0] & { completed: boolean };

const opportunities = getOpportunities();

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      opportunityId: '',
      projectDescription: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTasks([]);
    try {
      const selectedOpportunity = opportunities.find(o => o.id === values.opportunityId);
      const projectDescription = `For the project "${selectedOpportunity?.name}", ${values.projectDescription}`;
      const result = await generateTasksFromPrompt({ projectDescription });
      if (result && result.tasks) {
        setTasks(result.tasks.map(task => ({ ...task, completed: false })));
      }
    } catch (error) {
      console.error('Error generating tasks:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate tasks. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const toggleTask = (index: number) => {
    setTasks(currentTasks => 
      currentTasks.map((task, i) => 
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Wand2 className="h-5 w-5" />
              Generate Tasks
            </CardTitle>
            <CardDescription>Describe your project, and AI will break it down into actionable tasks.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="opportunityId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Opportunity</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an opportunity" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {opportunities.map((opp) => (
                            <SelectItem key={opp.id} value={opp.id}>
                              {opp.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="projectDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Task Objective</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Launch a new marketing campaign for our Q3 product release..."
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                  ) : (
                    'Generate Tasks'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Task List</CardTitle>
            <CardDescription>Your generated tasks will appear here.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center items-center h-48">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : tasks.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]"></TableHead>
                      <TableHead>Task</TableHead>
                      <TableHead>Assignee</TableHead>
                      <TableHead>Deadline</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tasks.map((task, index) => (
                      <TableRow key={index} className={task.completed ? 'bg-muted/50' : ''}>
                        <TableCell>
                          <Checkbox checked={task.completed} onCheckedChange={() => toggleTask(index)} id={`task-${index}`} />
                        </TableCell>
                        <TableCell>
                          <label htmlFor={`task-${index}`} className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>{task.taskName}</label>
                        </TableCell>
                        <TableCell className={task.completed ? 'line-through text-muted-foreground' : ''}>{task.assignee}</TableCell>
                        <TableCell className={task.completed ? 'line-through text-muted-foreground' : ''}>{task.deadline}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-12">
                No tasks generated yet. Use the form to get started.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
