
'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, Timestamp } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Loader2 } from 'lucide-react';

type Submission = {
    id: string;
    companyName: string;
    submittedAt: Timestamp;
    [key: string]: any;
};

export default function SubmissionsPage() {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSubmissions = async () => {
            setIsLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, "submissions"));
                const submissionsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Submission));
                // Sort by submission date, newest first
                submissionsData.sort((a, b) => b.submittedAt.toMillis() - a.submittedAt.toMillis());
                setSubmissions(submissionsData);
            } catch (error) {
                console.error("Error fetching submissions: ", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSubmissions();
    }, []);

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
                                        <div className="prose prose-sm max-w-none text-muted-foreground">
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
