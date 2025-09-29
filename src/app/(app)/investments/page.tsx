import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getInvestments } from '@/lib/data';
import { columns } from '@/components/investments/columns';
import { InvestmentTable } from '@/components/investments/investment-table';

export default function InvestmentsPage() {
    const investments = getInvestments();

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
                <InvestmentTable columns={columns} data={investments} />
            </CardContent>
        </Card>
    )
}
