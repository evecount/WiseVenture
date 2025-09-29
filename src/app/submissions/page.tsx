
'use client';

import { useEffect, useState, useCallback } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, Timestamp, doc, setDoc, updateDoc, getDoc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Rocket, Wand2, Search } from 'lucide-react';
import { analyzeSubmission, type AnalyzeSubmissionOutput } from '@/ai/flows/analyze-submission';
import { findMatchingOpportunities, type FindMatchingOpportunitiesOutput } from '@/ai/flows/find-matching-opportunities';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

type Submission = {
    id: string;
    companyName: string;
    submittedAt: Timestamp;
    status?: 'new' | 'promoted';
    type?: 'full-workbook' | 'operator-pitch' | 'interest-form';
    [key: string]: any;
};

type Opportunity = {
  id: string;
  name: string;
  description: string;
}

type AnalysisState = {
    [submissionId: string]: {
        isLoading: boolean;
        analysis?: AnalyzeSubmissionOutput;
        error?: string;
    };
};

type MatchState = {
    [submissionId: string]: {
        isLoading: boolean;
        matches?: FindMatchingOpportunitiesOutput;
        error?: string;
    };
};

export default function SubmissionsPage() {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [promotingId, setPromotingId] = useState<string | null>(null);
    const [analysisState, setAnalysisState] = useState<AnalysisState>({});
    const [matchState, setMatchState] = useState<MatchState>({});
    const [investorMandate, setInvestorMandate] = useState('');
    const { toast } = useToast();

    const fetchSubmissionsAndOpportunities = useCallback(async () => {
        setIsLoading(true);
        try {
            const subsQuerySnapshot = await getDocs(collection(db, "submissions"));
            const submissionsData = subsQuerySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Submission));
            submissionsData.sort((a, b) => b.submittedAt.toMillis() - a.submittedAt.toMillis());
            setSubmissions(submissionsData);

            const oppsQuerySnapshot = await getDocs(collection(db, "opportunities"));
            const opportunitiesData = oppsQuerySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Opportunity));
            setOpportunities(opportunitiesData);

        } catch (error) {
            console.error("Error fetching data: ", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not load submissions or opportunities.' });
        } finally {
            setIsLoading(false);
        }
    }, [toast]);

     const fetchInvestorMandate = useCallback(async () => {
        try {
            const settingsDoc = await getDoc(doc(db, 'settings', 'user-profile'));
            if (settingsDoc.exists()) {
                setInvestorMandate(settingsDoc.data().mandate);
            }
        } catch (error) {
            console.error("Error fetching investor mandate:", error);
        }
    }, []);

    useEffect(() => {
        fetchSubmissionsAndOpportunities();
        fetchInvestorMandate();
    }, [fetchSubmissionsAndOpportunities, fetchInvestorMandate]);

    const handlePromoteToOpportunity = async (submission: Submission) => {
        setPromotingId(submission.id);
        try {
            const description = Object.entries(submission)
                .filter(([key]) => !['id', 'submittedAt', 'status'].includes(key))
                .map(([key, value]) => `${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}: ${value}`)
                .join('\n');

            const newOpportunityRef = doc(collection(db, 'opportunities'));
            await setDoc(newOpportunityRef, {
                name: submission.companyName || 'Untitled Venture',
                description: description || `A new venture opportunity from submission: ${submission.id}`,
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
            fetchSubmissionsAndOpportunities();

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

    const handleAnalyzeSubmission = async (submission: Submission) => {
        if (!investorMandate) {
            toast({ variant: 'destructive', title: 'Error', description: 'Investor mandate not found. Please set it in Settings.' });
            return;
        }

        setAnalysisState(prev => ({ ...prev, [submission.id]: { isLoading: true } }));
        try {
            const submissionDetails = `Company: ${submission.companyName}. Pitch: ${submission.pitch}. Problem: ${submission.problem}. Customer: ${submission.customer}.`;
            const result = await analyzeSubmission({
                submissionDetails,
                investorMandate: investorMandate
            });
            setAnalysisState(prev => ({ ...prev, [submission.id]: { isLoading: false, analysis: result } }));
        } catch (error) {
            console.error("Error analyzing submission: ", error);
            setAnalysisState(prev => ({ ...prev, [submission.id]: { isLoading: false, error: 'Analysis failed.' } }));
            toast({ variant: 'destructive', title: 'Error', description: 'Could not analyze submission.' });
        }
    };

    const handleFindMatches = async (submission: Submission) => {
        setMatchState(prev => ({ ...prev, [submission.id]: { isLoading: true } }));
        try {
            const submissionDetails = `Name: ${submission.name}. LinkedIn: ${submission.linkedin}. Pitch/Experience: ${submission.pitch}`;
            const result = await findMatchingOpportunities({
                submissionDetails,
                opportunities,
            });
            setMatchState(prev => ({ ...prev, [submission.id]: { isLoading: false, matches: result } }));
        } catch (error) {
            console.error("Error finding matches:", error);
            setMatchState(prev => ({ ...prev, [submission.id]: { isLoading: false, error: 'Matching failed.' } }));
            toast({ variant: 'destructive', title: 'Error', description: 'Could not find matching opportunities.' });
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
                                        <div className="flex justify-between w-full pr-4 items-center">
                                            <div className="flex items-center gap-3">
                                                <span className="font-semibold">{submission.companyName || submission.name || 'Untitled Project'}</span>
                                                {submission.type === 'operator-pitch' && <Badge variant="secondary">Operator</Badge>}
                                            </div>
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
                                                    if (key !== 'id' && key !== 'submittedAt' && value && typeof value !== 'object') {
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
                                        
                                        <Separator className="my-4" />

                                        {submission.type !== 'operator-pitch' && analysisState[submission.id]?.analysis && (
                                            <div className="space-y-4">
                                                <h4 className="font-semibold text-foreground">AI Analysis</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                    <div className="space-y-2">
                                                        <p className="font-medium">Mandate Fit</p>
                                                        <div className="flex items-baseline gap-2">
                                                           <p className="text-2xl font-bold text-primary">{analysisState[submission.id]!.analysis!.mandateFit.matchPercentage}%</p>
                                                           <Badge>{analysisState[submission.id]!.analysis!.mandateFit.matchPercentage > 75 ? 'Strong Fit' : analysisState[submission.id]!.analysis!.mandateFit.matchPercentage > 50 ? 'Good Fit' : 'Low Fit'}</Badge>
                                                        </div>
                                                        <p className="text-muted-foreground italic">"{analysisState[submission.id]!.analysis!.mandateFit.rationale}"</p>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <p className="font-medium">Market Snapshot</p>
                                                        <p><strong>TAM:</strong> {analysisState[submission.id]!.analysis!.marketAnalysis.tam}</p>
                                                        <p><strong>Saturation:</strong> {analysisState[submission.id]!.analysis!.marketAnalysis.marketSaturation}</p>
                                                        <p><strong>Competitors:</strong> {analysisState[submission.id]!.analysis!.marketAnalysis.competitors.join(', ')}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        {analysisState[submission.id]?.error && <p className="text-destructive text-sm">{analysisState[submission.id]!.error}</p>}

                                        {submission.type === 'operator-pitch' && matchState[submission.id]?.matches && (
                                            <div className="space-y-4">
                                                <h4 className="font-semibold text-foreground">Top 3 Matching Opportunities</h4>
                                                <div className="space-y-3">
                                                    {matchState[submission.id]!.matches!.matches.map(match => (
                                                        <div key={match.opportunityId} className="p-3 border rounded-md">
                                                            <div className="flex justify-between items-center">
                                                                <p className="font-semibold">{match.opportunityName}</p>
                                                                <div className="flex items-baseline gap-2">
                                                                    <p className="text-lg font-bold text-primary">{match.matchScore}%</p>
                                                                    <Badge variant={match.matchScore > 75 ? "default" : "secondary"}>{match.matchScore > 75 ? 'Strong Match' : 'Good Match'}</Badge>
                                                                </div>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground italic mt-1">"{match.rationale}"</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        {matchState[submission.id]?.error && <p className="text-destructive text-sm">{matchState[submission.id]!.error}</p>}


                                        <div className="flex items-center gap-2 mt-4">
                                             {submission.type !== 'operator-pitch' ? (
                                                <>
                                                    <Button 
                                                        onClick={() => handleAnalyzeSubmission(submission)}
                                                        disabled={analysisState[submission.id]?.isLoading || !investorMandate}
                                                        variant="outline"
                                                    >
                                                        {analysisState[submission.id]?.isLoading ? (
                                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                        ) : (
                                                            <Wand2 className="mr-2 h-4 w-4" />
                                                        )}
                                                        {analysisState[submission.id]?.analysis ? 'Re-Analyze' : 'Analyze with AI'}
                                                    </Button>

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
                                                </>
                                             ) : (
                                                <Button
                                                    onClick={() => handleFindMatches(submission)}
                                                    disabled={matchState[submission.id]?.isLoading || opportunities.length === 0}
                                                >
                                                    {matchState[submission.id]?.isLoading ? (
                                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    ) : (
                                                        <Search className="mr-2 h-4 w-4" />
                                                    )}
                                                    {matchState[submission.id]?.matches ? 'Rematch' : 'Find Matches'}
                                                </Button>
                                             )}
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
