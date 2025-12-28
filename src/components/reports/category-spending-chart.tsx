"use client"

import * as React from "react"
import { Pie, PieChart, ResponsiveContainer, Cell, Legend, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { mockTransactions } from "@/lib/data"

const chartData = mockTransactions
    .filter(tx => tx.type === 'debit' && tx.status === 'Completed')
    .reduce((acc, tx) => {
        const existing = acc.find(item => item.category === tx.category);
        if (existing) {
            existing.amount += tx.amount;
        } else {
            acc.push({ category: tx.category, amount: tx.amount });
        }
        return acc;
    }, [] as { category: string; amount: number }[])
    .map(item => ({...item, fill: `hsl(var(--chart-${Object.keys(chartConfig).length + 1}))`}));


const chartConfig = {
  amount: {
    label: "Amount (NGN)",
  },
  Subscription: {
    label: "Subscription",
    color: "hsl(var(--chart-1))",
  },
  Groceries: {
    label: "Groceries",
    color: "hsl(var(--chart-2))",
  },
  Utilities: {
    label: "Utilities",
    color: "hsl(var(--chart-3))",
  },
  Transfer: {
    label: "Transfer",
    color: "hsl(var(--chart-4))",
  },
  Withdrawal: {
    label: "Withdrawal",
    color: "hsl(var(--chart-5))",
  },
  Other: {
    label: "Other",
    color: "hsl(var(--muted))",
  }
} satisfies ChartConfig

export default function CategorySpendingChart() {
  const totalAmount = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.amount, 0)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Category Breakdown</CardTitle>
        <CardDescription>Your spending by category for the last 30 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                cursor="pointer"
                content={<ChartTooltipContent nameKey="category" hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="amount"
                nameKey="category"
                innerRadius={60}
                strokeWidth={5}
              >
                 {chartData.map((entry) => (
                    <Cell key={entry.category} fill={chartConfig[entry.category as keyof typeof chartConfig]?.color || chartConfig.Other.color} />
                ))}
              </Pie>
               <Legend
                content={({ payload }) => {
                  return (
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                      {payload?.map((entry) => {
                          const item = chartData.find(d => d.category === entry.value);
                          const percentage = item ? (item.amount / totalAmount) * 100 : 0;
                        return (
                          <li key={entry.value} className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full" style={{backgroundColor: entry.color}} />
                            <span className="font-medium text-muted-foreground">{entry.value}</span>
                            <span>({percentage.toFixed(1)}%)</span>
                          </li>
                        )
                      })}
                    </ul>
                  )
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
