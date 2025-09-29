
'use client';
import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, notFound } from 'next/navigation';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, where, getDocs, updateDoc, writeBatch } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Lock, ListChecks } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Opportunity = {
  id: string;
  name: string;
  description: string;
  founderName: string;
};

type Task = {
  id: string;
  taskName: string;
  assignee: string;
  deadline: string;
  completed: boolean;
  opportunityId: string;
};

export default function FounderPortalPage({ params }: { params: { opportunityId: string } }) {
  const [isValidated, setIsValidated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const searchParams = useSearchParams();
  const accessKey = searchParams.get('key');
  const { toast } = useToast();

  const fetchTasks = useCallback(async () => {
    try {
      const q = query(collection(db, 'tasks'), where('opportunityId', '==', params.opportunityId));
      const querySnapshot = await getDocs(q);
      const fetchedTasks = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
      setTasks(fetchedTasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to fetch tasks.' });
    }
  }, [params.opportunityId, toast]);

  const updateOpportunityProgress = useCallback(async (currentTasks: Task[]) => {
    try {
        if (!currentTasks.length) return;
        
        const completedTasks = currentTasks.filter(t => t.completed);
        const progress = Math.round((completedTasks.length / currentTasks.length) * 100);

        const opportunityRef = doc(db, 'opportunities', params.opportunityId);
        await updateDoc(opportunityRef, { progress: progress });

    } catch (error) {
        console.error("Error updating opportunity progress:", error);
    }
  }, [params.opportunityId]);

  useEffect(() => {
    const validateAccess = async () => {
      setIsLoading(true);
      if (!accessKey || !params.opportunityId) {
        setIsValidated(false);
        setIsLoading(false);
        return;
      }

      try {
        const portalDocRef = doc(db, 'portals', params.opportunityId);
        const portalDocSnap = await getDoc(portalDocRef);

        if (portalDocSnap.exists() && portalDocSnap.data().accessKey === accessKey) {
          const opportunityDocRef = doc(db, 'opportunities', params.opportunityId);
          const opportunityDocSnap = await getDoc(opportunityDocRef);
          
          if(opportunityDocSnap.exists()){
            setOpportunity(opportunityDocSnap.data() as Opportunity);
            setIsValidated(true);
            await fetchTasks();
          } else {
             setIsValidated(false);
          }
        } else {
          setIsValidated(false);
        }
      } catch (error) {
        console.error('Validation error:', error);
        setIsValidated(false);
      } finally {
        setIsLoading(false);
      }
    };

    validateAccess();
  }, [accessKey, params.opportunityId, fetchTasks]);

  const toggleTask = async (task: Task) => {
    const newCompletedStatus = !task.completed;
    const updatedTasks = tasks.map(t => t.id === task.id ? { ...t, completed: newCompletedStatus } : t);
    setTasks(updatedTasks);
    
    try {
        const taskRef = doc(db, 'tasks', task.id);
        await updateDoc(taskRef, { completed: newCompletedStatus });
        await updateOpportunityProgress(updatedTasks);
        toast({ title: "Progress saved!" });
    } catch (error) {
        setTasks(tasks); // Revert on error
        console.error('Error updating task:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not save progress. Please try again.' });
    }
  };
  
  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Validating access...</p>
      </div>
    );
  }

  if (!isValidated || !opportunity) {
     return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-background p-4">
        <Card className="max-w-md w-full">
            <CardHeader className="text-center">
                <div className="mx-auto bg-destructive/10 p-3 rounded-full w-fit">
                    <Lock className="h-8 w-8 text-destructive" />
                </div>
                <CardTitle className="mt-4">Access Denied</CardTitle>
                <CardDescription>
                    The portal link is invalid or has expired. Please request a new link from the investor.
                </CardDescription>
            </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/40">
        <header className="bg-background border-b py-4 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold font-headline text-primary">{opportunity.name}</h1>
                <p className="text-muted-foreground">Welcome to your portal, {opportunity.founderName}.</p>
            </div>
        </header>

        <main className="py-8 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <ListChecks /> Your Task List
                        </CardTitle>
                        <CardDescription>
                            Check off tasks as you complete them to update your progress. The investor will be notified automatically.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         {tasks.length > 0 ? (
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
                                No tasks have been assigned for this project yet.
                            </div>
                            )}
                    </CardContent>
                </Card>
            </div>
        </main>
    </div>
  );
}
