'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { Investment } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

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
    accessorKey: 'equityStake',
    header: () => <div className="text-right">Equity</div>,
    cell: ({ row }) => (
      <div className="text-right">{row.getValue('equityStake')}%</div>
    ),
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
