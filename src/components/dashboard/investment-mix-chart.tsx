'use client';

import { Pie, PieChart, Cell, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { getInvestmentMixData } from '@/lib/data';

const chartData = getInvestmentMixData();

const chartConfig = {
    value: {
        label: "Value"
    }
};

export function InvestmentMixChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <PieChart accessibilityLayer>
        <Tooltip content={<ChartTooltipContent />} />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          innerRadius={50}
          strokeWidth={2}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}
