import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { getOpportunities } from "@/lib/data"

const opportunities = getOpportunities();

export default async function OpportunitiesPage() {

  // TODO: Replace with a real Firestore query
  const opportunities = getOpportunities();

  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold font-headline">Opportunity Portfolio</h1>
        <p className="text-muted-foreground">An overview of your self-funded ventures.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {opportunities.map(opp => (
            <Card key={opp.id} className="flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline">{opp.name}</CardTitle>
                    <CardDescription>{opp.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-muted-foreground">{opp.status}</span>
                        <span className="text-sm font-bold">{opp.progress}%</span>
                    </div>
                    <Progress value={opp.progress} />
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href={`/opportunity/${opp.id}`}>View Dashboard</Link>
                    </Button>
                </CardFooter>
            </Card>
        ))}
        <Card className="flex flex-col items-center justify-center border-dashed border-2 hover:border-primary transition-colors">
            <CardHeader className="text-center">
                <CardTitle className="font-headline">Create New Opportunity</CardTitle>
                <CardDescription>Start a new venture from one of your ideas.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button variant="outline">
                    + Add New
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
