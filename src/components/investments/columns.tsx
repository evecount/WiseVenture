'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { Investment } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';

export const columns: ColumnDef<Investment>[] = [
  {
    accessorKey: 'companyName',
    header: 'Company',
    cell: ({ row }) => {
      const companyName = row.original.companyName;
      return (
        <div className="flex items-center gap-3">
          <Image
            src={`https://picsum.photos/seed/${companyName}/40/40`}
            alt={companyName}
            width={32}
            height={32}
            className="rounded-full"
            data-ai-hint="logo"
          />
          <span className="font-medium">{companyName}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'amount',
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('amount'));
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(amount);
      return <div className="text-right font-mono">{formatted}</div>;
    },
  },
    {
    accessorKey: 'progress',
    header: 'Progress',
    cell: ({ row }) => {
      const progress = row.original.progress || 0;
      return <div className="flex items-center gap-2">
        <Progress value={progress} className="w-24" />
        <span className="text-sm text-muted-foreground">{progress}%</span>
      </div>;
    },
  },
  {
    accessorKey: 'investmentDate',
    header: 'Date',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as Investment['status'];
      const variant = {
        active: 'default',
        exited: 'secondary',
        'written-off': 'destructive',
      }[status];
      return <Badge variant={variant as any}>{status}</Badge>;
    },
  },
];
