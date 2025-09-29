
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
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Loader2 } from "lucide-react";

type Opportunity = {
    id: string;
    name: string;
    description: string;
    [key: string]: any;
}

export default function OpportunityDashboardPage({ params }: { params: { id: string } }) {
    const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOpportunity = async () => {
            if (!params.id) return;
            setIsLoading(true);
            try {
                const docRef = doc(db, "opportunities", params.id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setOpportunity({ id: docSnap.id, ...docSnap.data() } as Opportunity);
                } else {
                    notFound();
                }
            } catch (error) {
                console.error("Error fetching opportunity:", error);
                notFound();
            } finally {
                setIsLoading(false);
            }
        };

        fetchOpportunity();
    }, [params.id]);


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
                            <CardTitle className="font-headline">Investment Mix</CardTitle>
                            <CardDescription>Distribution of your portfolio by sector.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex justify-center">
                            <InvestmentMixChart />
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
