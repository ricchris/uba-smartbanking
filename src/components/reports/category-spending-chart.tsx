
'use client';

import * as React from 'react';
import { Pie, PieChart, ResponsiveContainer, Cell, Legend } from 'recharts';
import { collectionGroup, query, where } from 'firebase/firestore';
import type { DateRange } from 'react-day-picker';
import { isValid } from 'date-fns';


import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Transaction } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const chartConfig = {
  amount: {
    label: 'Amount (GHS)',
  },
  Subscription: {
    label: 'Subscription',
    color: 'hsl(var(--chart-1))',
  },
  Groceries: {
    label: 'Groceries',
    color: 'hsl(var(--chart-2))',
  },
  Utilities: {
    label: 'Utilities',
    color: 'hsl(var(--chart-3))',
  },
  Transfer: {
    label: 'Transfer',
    color: 'hsl(var(--chart-4))',
  },
  Withdrawal: {
    label: 'Withdrawal',
    color: 'hsl(var(--chart-5))',
  },
  Other: {
    label: 'Other',
    color: 'hsl(var(--muted))',
  },
} satisfies ChartConfig;

interface CategorySpendingChartProps {
    dateRange?: DateRange;
}

export default function CategorySpendingChart({ dateRange }: CategorySpendingChartProps) {
  const { user } = useUser();
  const firestore = useFirestore();

  const { from, to } = React.useMemo(() => {
    return {
      from: dateRange?.from,
      to: dateRange?.to,
    };
  }, [dateRange]);

  const transactionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    let q = query(
      collectionGroup(firestore, 'transactions'),
      where('userId', '==', user.uid),
      where('transactionType', '==', 'debit')
    );

    if (from && isValid(from)) {
        q = query(q, where('transactionDate', '>=', from.toISOString()));
    }
    if (to && isValid(to)) {
        q = query(q, where('transactionDate', '<=', to.toISOString()));
    }

    return q;
  }, [firestore, user, from, to]);

  const { data: transactions, isLoading } =
    useCollection<Transaction>(transactionsQuery);

  const chartData = React.useMemo(() => {
    if (!transactions) return [];
    return transactions
      .filter((tx) => tx.status === 'Completed')
      .reduce(
        (acc, tx) => {
          const category = tx.category || 'Other';
          const existing = acc.find((item) => item.category === category);
          if (existing) {
            existing.amount += tx.amount;
          } else {
            acc.push({ category, amount: tx.amount });
          }
          return acc;
        },
        [] as { category: string; amount: number }[]
      )
      .map((item) => ({
        ...item,
        fill: `hsl(var(--chart-${Object.keys(chartConfig).length + 1}))`,
      }));
  }, [transactions]);

  const totalAmount = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.amount, 0);
  }, [chartData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Category Breakdown</CardTitle>
        <CardDescription>
          Your spending by category for the selected period.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center items-center h-[300px]">
            <Skeleton className="w-[250px] h-[250px] rounded-full" />
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
                {chartData.length > 0 ? (
              <PieChart>
                <ChartTooltip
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
                    <Cell
                      key={entry.category}
                      fill={
                        chartConfig[entry.category as keyof typeof chartConfig]
                          ?.color || chartConfig.Other.color
                      }
                    />
                  ))}
                </Pie>
                <Legend
                  content={({ payload }) => {
                    return (
                      <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                        {payload?.map((entry) => {
                          const item = chartData.find(
                            (d) => d.category === entry.value
                          );
                          const percentage =
                            totalAmount > 0 && item
                              ? (item.amount / totalAmount) * 100
                              : 0;
                          return (
                            <li
                              key={entry.value}
                              className="flex items-center gap-2"
                            >
                              <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: entry.color }}
                              />
                              <span className="font-medium text-muted-foreground">
                                {entry.value}
                              </span>
                              <span>({percentage.toFixed(1)}%)</span>
                            </li>
                          );
                        })}
                      </ul>
                    );
                  }}
                />
              </PieChart>
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        No data for this period.
                    </div>
                )}
            </ResponsiveContainer>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
