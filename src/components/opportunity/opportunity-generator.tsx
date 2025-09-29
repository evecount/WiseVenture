
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Loader2, Wand2, User, Target, BrainCircuit, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { analyzeSubmission, type AnalyzeSubmissionOutput } from '@/ai/flows/analyze-submission';
import { generateOperatorProfile, type GenerateOperatorProfileOutput } from '@/ai/flows/generate-operator-profile';
import { Separator } from '@/components/ui/separator';
import { Badge } from '../ui/badge';
import { addDoc, collection, doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

type Opportunity = {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: string;
}

type OpportunityGeneratorProps = {
    onOpportunityCreated: (opportunity: Opportunity) => void;
}

export function OpportunityGenerator({ onOpportunityCreated }: OpportunityGeneratorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [idea, setIdea] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<AnalyzeSubmissionOutput | null>(null);
    const [profileResult, setProfileResult] = useState<GenerateOperatorProfileOutput | null>(null);
    const [investorMandate, setInvestorMandate] = useState('');
    const { toast } = useToast();

    const fetchInvestorMandate = useCallback(async () => {
        if (!isOpen) return; // Only fetch when dialog is open
        try {
            const settingsDoc = await getDoc(doc(db, 'settings', 'user-profile'));
            if (settingsDoc.exists()) {
                setInvestorMandate(settingsDoc.data().mandate);
            } else {
                 toast({ variant: 'destructive', title: 'Mandate Not Found', description: 'Please set your investment mandate in the Settings page first.' });
            }
        } catch (error) {
            console.error("Error fetching investor mandate:", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not load investor mandate for analysis.' });
        }
    }, [toast, isOpen]);

    useEffect(() => {
        fetchInvestorMandate();
    }, [fetchInvestorMandate]);


    const handleAnalyze = async () => {
        if (!idea.trim() || !companyName.trim()) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please provide a company name and idea description.' });
            return;
        }
         if (!investorMandate) {
            toast({ variant: 'destructive', title: 'Error', description: 'Investor mandate not found. Please set it in Settings.' });
            return;
        }
        setIsLoading(true);
        setAnalysisResult(null);
        setProfileResult(null);

        try {
            const [analysis, profile] = await Promise.all([
                analyzeSubmission({ submissionDetails: idea, investorMandate: investorMandate }),
                generateOperatorProfile({ projectDescription: idea })
            ]);
            setAnalysisResult(analysis);
            setProfileResult(profile);
        } catch (error) {
            console.error("Error generating opportunity analysis:", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not analyze the idea. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveOpportunity = async () => {
        setIsLoading(true);
        try {
            const newOppRef = await addDoc(collection(db, 'opportunities'), {
                name: companyName,
                description: idea,
                progress: 5,
                status: 'Idea Stage',
                createdAt: new Date(),
                // Optionally store analysis and profile data
                aiAnalysis: analysisResult,
                operatorProfile: profileResult,
            });

            onOpportunityCreated({
                id: newOppRef.id,
                name: companyName,
                description: idea,
                progress: 5,
                status: 'Idea Stage'
            })

            toast({ title: 'Success!', description: 'New opportunity has been created.' });
            resetAndClose();
        } catch (error) {
            console.error("Error saving opportunity:", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Failed to save the opportunity.' });
        } finally {
            setIsLoading(false);
        }
    };
    
    const resetAndClose = () => {
        setIsOpen(false);
        setIdea('');
        setCompanyName('');
        setAnalysisResult(null);
        setProfileResult(null);
        setIsLoading(false);
    }


    return (
        <>
            <Card 
                onClick={() => setIsOpen(true)}
                className="flex flex-col items-center justify-center border-dashed border-2 hover:border-primary transition-colors cursor-pointer"
            >
                <CardHeader className="text-center">
                    <CardTitle className="font-headline">Create New Opportunity</CardTitle>
                    <CardDescription>Use AI to flesh out and vet your next venture idea.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline">
                        + Add New
                    </Button>
                </CardContent>
            </Card>

            <Dialog open={isOpen} onOpenChange={(open) => { if (!open) resetAndClose()}}>
                <DialogContent className="sm:max-w-3xl">
                    <DialogHeader>
                        <DialogTitle className="font-headline flex items-center gap-2"><Wand2/> AI Opportunity Generator</DialogTitle>
                        <DialogDescription>
                            Input your venture idea below. The AI will analyze it against your investment mandate and generate a profile for an ideal operator.
                        </DialogDescription>
                    </DialogHeader>
                    
                    {!analysisResult && !profileResult ? (
                         <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="company-name">Company Name</Label>
                                <Input id="company-name" value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder="e.g., QuantumLeap" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="idea-description">Venture Idea / Elevator Pitch</Label>
                                <Textarea 
                                    id="idea-description"
                                    value={idea}
                                    onChange={(e) => setIdea(e.target.value)}
                                    placeholder="Describe the problem, the solution, and the target market..." 
                                    className="min-h-[150px]"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="py-4 space-y-6 max-h-[60vh] overflow-y-auto pr-4">
                             <div className="space-y-2">
                                <h3 className="text-lg font-semibold font-headline">{companyName}</h3>
                                <p className="text-sm text-muted-foreground">{idea}</p>
                            </div>

                            <Separator />

                            {analysisResult && (
                                <div>
                                    <h4 className="font-semibold text-lg font-headline flex items-center gap-2 mb-4"><BrainCircuit/> AI Analysis Summary</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                                        <div className="space-y-2">
                                            <p className="font-medium flex items-center gap-2"><Target/> Mandate Fit</p>
                                            <div className="flex items-baseline gap-2">
                                               <p className="text-3xl font-bold text-primary">{analysisResult.mandateFit.matchPercentage}%</p>
                                               <Badge>{analysisResult.mandateFit.matchPercentage > 75 ? 'Strong Fit' : analysisResult.mandateFit.matchPercentage > 50 ? 'Good Fit' : 'Low Fit'}</Badge>
                                            </div>
                                            <p className="text-muted-foreground italic">"{analysisResult.mandateFit.rationale}"</p>
                                        </div>
                                        <div className="space-y-2">
                                            <p className="font-medium">Market Snapshot</p>
                                            <p><strong>TAM:</strong> {analysisResult.marketAnalysis.tam}</p>
                                            <p><strong>Saturation:</strong> {analysisResult.marketAnalysis.marketSaturation}</p>
                                            <p><strong>Competitors:</strong> {analysisResult.marketAnalysis.competitors.join(', ')}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {profileResult && (
                                <div>
                                    <h4 className="font-semibold text-lg font-headline flex items-center gap-2 mb-4"><User/> Ideal Operator Profile</h4>
                                    <div className="space-y-4 text-sm">
                                        <p className="text-muted-foreground italic">"{profileResult.idealOperatorProfile.profileSummary}"</p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <h5 className="font-medium flex items-center gap-2 mb-2"><Star/> Key Skills</h5>
                                                <ul className="list-disc pl-5 space-y-1">
                                                    {profileResult.idealOperatorProfile.keySkills.map(skill => <li key={skill}>{skill}</li>)}
                                                </ul>
                                            </div>
                                            <div>
                                                <h5 className="font-medium mb-2">Relevant Experience</h5>
                                                <ul className="list-disc pl-5 space-y-1">
                                                    {profileResult.idealOperatorProfile.experience.map(exp => <li key={exp}>{exp}</li>)}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    <DialogFooter>
                        {analysisResult || profileResult ? (
                            <>
                                <Button variant="outline" onClick={() => { setAnalysisResult(null); setProfileResult(null); }}>Back to Edit</Button>
                                <Button onClick={handleSaveOpportunity} disabled={isLoading}>
                                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                                    Save Opportunity
                                </Button>
                            </>
                        ) : (
                            <Button onClick={handleAnalyze} disabled={isLoading || !investorMandate} className="w-full">
                                {isLoading ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Wand2 className="mr-2 h-4 w-4" />
                                )}
                                Generate Analysis
                            </Button>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
