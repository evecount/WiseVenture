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
import { getOpportunityById } from "@/lib/data"
import { notFound } from "next/navigation"

export default function OpportunityDashboardPage({ params }: { params: { id: string } }) {
    const opportunity = getOpportunityById(params.id)

    if (!opportunity) {
        notFound();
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
