import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { StatCard } from "@/components/dashboard/stat-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DatePicker } from "@/components/opportunity/date-picker"

export default function OpportunityPage() {
  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold font-headline">Opportunity Dashboard: Pre-Invested Flux</h1>
        <p className="text-muted-foreground">The objective system for a high-potential venture, ready for an operator.</p>
        <div className="flex items-center gap-2 mt-2">
            <p className="text-sm text-muted-foreground">Opportunity ID (Creator): 12286742855575571440</p>
            <Button variant="outline" size="sm">Copy Share Link</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Set Core Metrics (Opportunity Configuration)</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="grid gap-2">
                <Label htmlFor="runway">Runway End Date</Label>
                <DatePicker placeholder="e.g., 2025-12-31" id="runway" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="kill-switch">Kill Switch Metric</Label>
                <Input id="kill-switch" placeholder="e.g., <$500 Monthly" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="north-star">North Star Metric</Label>
                <Input id="north-star" placeholder="e.g., 20 Repeat Cust" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="inventory-risk">Inventory Risk Cap</Label>
                <Input id="inventory-risk" placeholder="e.g., 50 Units" />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="date-field">Date</Label>
                <DatePicker placeholder="dd/mm/yyyy" id="date-field" />
            </div>
            <div className="flex items-end">
                <Button className="w-full lg:w-auto">Update Metrics</Button>
            </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 font-headline">
        <StatCard title="CRITICAL CLOCK (Runway End)" value="N/A" />
        <StatCard title="FAILURE GUARDRAIL (Pivot Point)" value="N/A" />
        <StatCard title="NORTH STAR GOAL (Success Target)" value="N/A" />
        <StatCard title="INVENTORY RISK (Max Units)" value="N/A" />
        <StatCard title="LAUNCH DEADLINE (Milestone 3)" value="N/A" />
      </div>

    </div>
  )
}
