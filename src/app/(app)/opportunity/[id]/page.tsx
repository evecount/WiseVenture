
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { StatCard } from "@/components/dashboard/stat-card"
import { PerformanceChart } from "@/components/dashboard/performance-chart"
import { InvestmentMixChart } from "@/components/dashboard/investment-mix-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { notFound } from "next/navigation"
import { useState, useEffect } from "react";
import { doc, getDoc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Loader2, Key, Link as LinkIcon, Copy } from "lucide-react";
import { generateFounderPortal } from "@/ai/flows/generate-founder-portal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";

type Opportunity = {
    id: string;
    name: string;
    description: string;
    founderName?: string;
    accessKey?: string;
    [key: string]: any;
}

export default function OpportunityDashboardPage({ params }: { params: { id: string } }) {
    const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [founderName, setFounderName] = useState('');
    const { toast } = useToast();

    useEffect(() => {
        if (!params.id) return;
        setIsLoading(true);

        const docRef = doc(db, "opportunities", params.id);
        
        const unsubscribe = onSnapshot(docRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = { id: docSnap.id, ...docSnap.data() } as Opportunity;
                setOpportunity(data);
                if (data.founderName) {
                    setFounderName(data.founderName);
                }
            } else {
                notFound();
            }
            setIsLoading(false);
        }, (error) => {
            console.error("Error fetching opportunity:", error);
            notFound();
            setIsLoading(false);
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();

    }, [params.id]);

     const handleGeneratePortal = async () => {
        if (!founderName.trim()) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please enter the founder\'s name.' });
            return;
        }
        setIsGenerating(true);
        try {
            const result = await generateFounderPortal({
                opportunityId: params.id,
                founderName: founderName,
            });
            // The onSnapshot listener will update the state automatically
            toast({ title: 'Success', description: 'Founder portal generated!' });
        } catch (error) {
            console.error("Error generating founder portal:", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not generate the portal.' });
        } finally {
            setIsGenerating(false);
        }
    };
    
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({ title: "Copied!", description: "The text has been copied to your clipboard." });
    };

    const portalUrl = opportunity?.accessKey ? `${window.location.origin}/portal/${opportunity.id}?key=${opportunity.accessKey}` : '';


    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-[80vh]">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        )
    }

    if (!opportunity) {
        return notFound();
    }

  return (
    <div className="flex flex-col gap-8">
        <div>
            <h1 className="text-3xl font-bold font-headline">{opportunity.name} Dashboard</h1>
            <p className="text-muted-foreground">{opportunity.description}</p>
        </div>
        <div className="flex flex-col gap-4 md:gap-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 font-headline">
                <StatCard title="Runway End Date" value="Dec 2025" />
                <StatCard title="Kill Switch Metric" value="< 100k MRR" />
                <StatCard title="North Star Metric" value="25% WoW Growth" />
                <StatCard title="Inventory Risk Cap" value="$50,000" />
                <StatCard title="Target Launch Date" value="Q4 2024" />
            </div>
            <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
                <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle className="font-headline">Company Performance</CardTitle>
                    <CardDescription>Monthly recurring revenue and active users.</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <PerformanceChart />
                </CardContent>
                </Card>
                <div className="lg:col-span-2 grid gap-4 auto-rows-min">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Founder Portal</CardTitle>
                            <CardDescription>Generate a secure portal for your founder to update their progress.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!opportunity.accessKey ? (
                                <>
                                    <div className="space-y-2">
                                        <Label htmlFor="founder-name">Founder's Name</Label>
                                        <Input 
                                            id="founder-name" 
                                            placeholder="Enter the founder's first name" 
                                            value={founderName} 
                                            onChange={(e) => setFounderName(e.target.value)} 
                                        />
                                    </div>
                                    <Button onClick={handleGeneratePortal} disabled={isGenerating || !founderName} className="w-full">
                                        {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Key className="mr-2 h-4 w-4" />}
                                        Generate Portal
                                    </Button>
                                </>
                            ) : (
                                <div className="space-y-3">
                                    <p className="text-sm">Founder: <strong>{opportunity.founderName}</strong></p>
                                    <div className="space-y-1">
                                        <Label className="flex items-center gap-2"><LinkIcon className="h-4 w-4" /> Portal Link</Label>
                                        <div className="flex gap-2">
                                            <Input value={portalUrl} readOnly />
                                            <Button variant="outline" size="icon" onClick={() => copyToClipboard(portalUrl)}><Copy className="h-4 w-4" /></Button>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="flex items-center gap-2"><Key className="h-4 w-4" /> Access Key</Label>
                                        <div className="flex gap-2">
                                            <Input value={opportunity.accessKey} readOnly />
                                            <Button variant="outline" size="icon" onClick={() => copyToClipboard(opportunity.accessKey)}><Copy className="h-4 w-4" /></Button>
                                        </div>
                                    </div>
                                    <p className="text-xs text-muted-foreground pt-2">Share the Portal Link with your founder. They will need it to access their task dashboard.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <RecentActivity />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </div>
  )
}
