
'use client';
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
import { useState, useEffect } from "react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Loader2 } from "lucide-react";
import { OpportunityGenerator } from "@/components/opportunity/opportunity-generator";

type Opportunity = {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: string;
}

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOpportunities = async () => {
    setIsLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "opportunities"));
      const opportunitiesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Opportunity));
      setOpportunities(opportunitiesData);
    } catch (error) {
      console.error("Error fetching opportunities: ", error);
      // Handle error, e.g., show a toast notification
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const handleOpportunityCreated = (newOpportunity: Opportunity) => {
    setOpportunities(prev => [newOpportunity, ...prev]);
  }

  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold font-headline">Opportunity Portfolio</h1>
        <p className="text-muted-foreground">An overview of ideas you need operators for.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      ) : (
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
          <OpportunityGenerator onOpportunityCreated={handleOpportunityCreated} />
        </div>
      )}
    </div>
  )
}
