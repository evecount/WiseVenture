'use client';
import { useState, useEffect } from 'react';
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
import { useProject } from '@/context/project-context';
import { db } from '@/lib/firebase';
import { collection, addDoc, query, where, getDocs, doc, updateDoc, writeBatch } from 'firebase/firestore';

const formSchema = z.object({
  projectDescription: z.string().min(10, 'Please provide a more detailed project description.'),
});

type Task = {
  id: string;
  taskName: string;
  assignee: string;
  deadline: string;
  completed: boolean;
  opportunityId: string;
};

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const { toast } = useToast();
  const { selectedProjectId, opportunities } = useProject();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectDescription: '',
    },
  });
  
  const selectedOpportunity = opportunities.find(o => o.id === selectedProjectId);

  const fetchTasks = async () => {
    if (!selectedProjectId || selectedProjectId === 'all') {
      setTasks([]);
      setIsFetching(false);
      return;
    }
    setIsFetching(true);
    try {
      const q = query(collection(db, 'tasks'), where('opportunityId', '==', selectedProjectId));
      const querySnapshot = await getDocs(q);
      const fetchedTasks = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
      setTasks(fetchedTasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to fetch tasks.' });
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [selectedProjectId]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!selectedProjectId || selectedProjectId === 'all') {
        toast({ variant: 'destructive', title: 'No Project Selected', description: 'Please select an opportunity from the header dropdown first.' });
        return;
    }

    setIsGenerating(true);
    try {
      const projectDescription = `For the project "${selectedOpportunity?.name}", ${values.projectDescription}`;
      const result = await generateTasksFromPrompt({ projectDescription });
      if (result && result.tasks) {
        const batch = writeBatch(db);
        result.tasks.forEach(task => {
            const newTaskRef = doc(collection(db, 'tasks'));
            batch.set(newTaskRef, {
                ...task,
                completed: false,
                opportunityId: selectedProjectId,
                createdAt: new Date(),
            });
        });
        await batch.commit();
        toast({ title: 'Success', description: `${result.tasks.length} tasks have been generated and saved.` });
        fetchTasks(); // Refresh tasks
      }
    } catch (error) {
      console.error('Error generating tasks:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate tasks. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  }

  const toggleTask = async (task: Task) => {
    const updatedTasks = tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t);
    setTasks(updatedTasks);
    
    try {
        const taskRef = doc(db, 'tasks', task.id);
        await updateDoc(taskRef, { completed: !task.completed });
    } catch (error) {
        // Revert UI change on error
        setTasks(tasks);
        console.error('Error updating task:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not update task status.' });
    }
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
            <CardDescription>
              {selectedOpportunity 
                ? `Generate tasks for "${selectedOpportunity.name}". Describe your objective.`
                : 'Select an opportunity from the header to generate tasks.'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                          disabled={!selectedOpportunity}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isGenerating || !selectedOpportunity}>
                  {isGenerating ? (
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
            <CardTitle className="font-headline">Task List for {selectedOpportunity?.name || '...'}</CardTitle>
            <CardDescription>
              {
                !selectedOpportunity 
                  ? "Select a project to see its tasks."
                  : "Your generated tasks will appear here."
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isFetching ? (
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
                    {tasks.map((task) => (
                      <TableRow key={task.id} className={task.completed ? 'bg-muted/50' : ''}>
                        <TableCell>
                          <Checkbox checked={task.completed} onCheckedChange={() => toggleTask(task)} id={`task-${task.id}`} />
                        </TableCell>
                        <TableCell>
                          <label htmlFor={`task-${task.id}`} className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>{task.taskName}</label>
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
                {!selectedOpportunity ? "No project selected." : "No tasks found. Use the form to generate some."}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
