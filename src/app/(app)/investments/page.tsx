
'use client';
import { useState, useEffect } from 'react';
import { PlusCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { columns } from '@/components/investments/columns';
import { InvestmentTable } from '@/components/investments/investment-table';
import { db } from '@/lib/firebase';
import { collection, getDocs, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import type { Investment } from '@/lib/data';

type FirestoreInvestment = Omit<Investment, 'investmentDate'> & {
  investmentDate: Timestamp;
};

export default function InvestmentsPage() {
    const [investments, setInvestments] = useState<Investment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchInvestments = async () => {
            setIsLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, "investments"));
                const investmentsData = querySnapshot.docs.map(doc => {
                    const data = doc.data() as FirestoreInvestment;
                    return {
                        ...data,
                        id: doc.id,
                        investmentDate: data.investmentDate.toDate().toLocaleDateString(),
                    } as Investment;
                });
                setInvestments(investmentsData);
            } catch (error) {
                console.error("Error fetching investments: ", error);
                toast({ variant: 'destructive', title: 'Error', description: 'Could not load investments.' });
            } finally {
                setIsLoading(false);
            }
        };

        fetchInvestments();
    }, [toast]);

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline">Investment Portfolio</CardTitle>
                    <CardDescription>An overview of your angel investments.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Investment
                </Button>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    </div>
                ) : (
                    <InvestmentTable columns={columns} data={investments} />
                )}
            </CardContent>
        </Card>
    )
}
