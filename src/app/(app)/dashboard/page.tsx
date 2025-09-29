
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
import { useState, useEffect } from "react";
import { collection, getDocs, getCountFromServer } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalInvestment: 0,
    activeInvestments: 0,
    opportunities: 0,
    submissions: 0,
    portfolioIRR: '18.2%' // Placeholder
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const investmentsSnapshot = await getDocs(collection(db, 'investments'));
        let totalInvestment = 0;
        let activeInvestments = 0;
        investmentsSnapshot.forEach(doc => {
            const investment = doc.data();
            totalInvestment += investment.amount || 0;
            if (investment.status === 'active') {
                activeInvestments++;
            }
        });

        const opportunitiesSnapshot = await getCountFromServer(collection(db, 'opportunities'));
        const submissionsSnapshot = await getCountFromServer(collection(db, 'submissions'));

        setStats(prev => ({
            ...prev,
            totalInvestment,
            activeInvestments,
            opportunities: opportunitiesSnapshot.data().count,
            submissions: submissionsSnapshot.data().count,
        }));

      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}k`;
    }
    return `$${value}`;
  }

  if (isLoading) {
    return (
        <div className="flex justify-center items-center h-[80vh]">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 font-headline">
        <StatCard title="Total Investment" value={formatCurrency(stats.totalInvestment)} />
        <StatCard title="Active Investments" value={stats.activeInvestments.toString()} />
        <StatCard title="Opportunities" value={stats.opportunities.toString()} />
        <StatCard title="Submissions" value={stats.submissions.toString()} />
        <StatCard title="Portfolio IRR" value={stats.portfolioIRR} />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Portfolio Performance</CardTitle>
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
  )
}
