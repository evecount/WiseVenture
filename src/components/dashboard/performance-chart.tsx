'use client';

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { getPerformanceData } from '@/lib/data';

const chartData = getPerformanceData();

const chartConfig = {
  mrr: {
    label: 'MRR',
    color: 'hsl(var(--primary))',
  },
  users: {
    label: 'Users',
    color: 'hsl(var(--accent))',
  },
};

export function PerformanceChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          yAxisId="left"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `$${value / 1000}k`}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <Tooltip content={<ChartTooltipContent />} />
        <defs>
            <linearGradient id="colorMrr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartConfig.mrr.color} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={chartConfig.mrr.color} stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartConfig.users.color} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={chartConfig.users.color} stopOpacity={0}/>
            </linearGradient>
        </defs>
        <Area
          yAxisId="left"
          type="monotone"
          dataKey="mrr"
          stroke={chartConfig.mrr.color}
          fillOpacity={1} 
          fill="url(#colorMrr)"
          strokeWidth={2}
        />
        <Area
          yAxisId="right"
          type="monotone"
          dataKey="users"
          stroke={chartConfig.users.color}
          fillOpacity={1}
          fill="url(#colorUsers)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  );
}
