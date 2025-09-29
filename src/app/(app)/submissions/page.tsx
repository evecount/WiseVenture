
'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, Timestamp, doc, setDoc, updateDoc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Rocket } from 'lucide-react';

type Submission = {
    id: string;
    companyName: string;
    submittedAt: Timestamp;
    status?: 'new' | 'promoted';
    [key: string]: any;
};

export default function SubmissionsPage() {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [promotingId, setPromotingId] = useState<string | null>(null);
    const { toast } = useToast();

    const fetchSubmissions = async () => {
        setIsLoading(true);
        try {
            const querySnapshot = await getDocs(collection(db, "submissions"));
            const submissionsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Submission));
            submissionsData.sort((a, b) => b.submittedAt.toMillis() - a.submittedAt.toMillis());
            setSubmissions(submissionsData);
        } catch (error) {
            console.error("Error fetching submissions: ", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not load submissions.' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const handlePromoteToOpportunity = async (submission: Submission) => {
        setPromotingId(submission.id);
        try {
            const newOpportunityRef = doc(collection(db, 'opportunities'));
            await setDoc(newOpportunityRef, {
                name: submission.companyName || 'Untitled Venture',
                description: `A new venture opportunity from submission: ${submission.id}`,
                progress: 10, // Initial progress
                status: 'Initial Review',
                createdAt: new Date(),
            });

            const submissionRef = doc(db, 'submissions', submission.id);
            await updateDoc(submissionRef, { status: 'promoted' });

            toast({
                title: 'Success!',
                description: `${submission.companyName} has been promoted to an opportunity.`,
            });
            // Refresh the submissions list to show the updated status
            fetchSubmissions();

        } catch (error) {
            console.error("Error promoting to opportunity: ", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not promote submission.',
            });
        } finally {
            setPromotingId(null);
        }
    };

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Workbook Submissions</h1>
                <p className="text-muted-foreground">Review applications from potential founders and operators.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Received Applications</CardTitle>
                    <CardDescription>
                        {isLoading ? 'Loading submissions...' : `You have received ${submissions.length} submissions.`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex justify-center items-center h-48">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : submissions.length > 0 ? (
                        <Accordion type="single" collapsible className="w-full">
                            {submissions.map(submission => (
                                <AccordionItem key={submission.id} value={submission.id}>
                                    <AccordionTrigger>
                                        <div className="flex justify-between w-full pr-4">
                                            <span className="font-semibold">{submission.companyName || 'Untitled Project'}</span>
                                            <span className="text-sm text-muted-foreground">
                                                {submission.submittedAt ? new Date(submission.submittedAt.seconds * 1000).toLocaleDateString() : 'No date'}
                                            </span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <div className="prose prose-sm max-w-none text-muted-foreground mb-4">
                                            <h4 className="font-semibold text-foreground">Submission Details</h4>
                                            <ul>
                                                {Object.entries(submission).map(([key, value]) => {
                                                    if (key !== 'id' && key !== 'submittedAt' && value) {
                                                        return (
                                                            <li key={key}>
                                                                <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong>{' '}
                                                                {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value.toString()}
                                                            </li>
                                                        )
                                                    }
                                                    return null;
                                                })}
                                            </ul>
                                        </div>
                                        <Button 
                                            onClick={() => handlePromoteToOpportunity(submission)} 
                                            disabled={promotingId === submission.id || submission.status === 'promoted'}
                                        >
                                            {promotingId === submission.id ? (
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            ) : (
                                                <Rocket className="mr-2 h-4 w-4" />
                                            )}
                                            {submission.status === 'promoted' ? 'Promoted' : 'Promote to Opportunity'}
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                        <p className="text-center text-muted-foreground py-12">No submissions yet.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
