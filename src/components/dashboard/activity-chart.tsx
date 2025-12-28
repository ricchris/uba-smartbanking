
'use client';

import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts';
import {
  collectionGroup,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { format, subMonths, startOfMonth, endOfMonth, eachMonthOfInterval, isValid } from 'date-fns';
import type { DateRange } from 'react-day-picker';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Transaction } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const chartConfig = {
  income: {
    label: 'Income',
    color: 'hsl(var(--chart-1))',
  },
  expense: {
    label: 'Expense',
    color: 'hsl(var(--chart-2))',
  },
};

interface ActivityChartProps {
    dateRange?: DateRange;
}

export default function ActivityChart({ dateRange }: ActivityChartProps) {
  const { user } = useUser();
  const firestore = useFirestore();

  const { from, to } = useMemo(() => {
    return {
      from: dateRange?.from,
      to: dateRange?.to,
    };
  }, [dateRange]);

  const transactionsQuery = useMemoFirebase(() => {
    if (!user) return null;

    let q = query(
        collectionGroup(firestore, 'transactions'),
        where('userId', '==', user.uid)
    );

    if (from && isValid(from)) {
        q = query(q, where('transactionDate', '>=', from.toISOString()));
    }
    if (to && isValid(to)) {
        q = query(q, where('transactionDate', '<=', to.toISOString()));
    }

    if(!from && !to) {
        const sixMonthsAgo = subMonths(new Date(), 6);
        q = query(q, where('transactionDate', '>=', sixMonthsAgo.toISOString()));
    }
    
    q = query(q, orderBy('transactionDate', 'desc'));

    return q;
  }, [firestore, user, from, to]);

  const { data: transactions, isLoading } =
    useCollection<Transaction>(transactionsQuery);

  const chartData = useMemo(() => {
    if (!transactions) return [];

    const interval = (from && to) ? { start: from, end: to } : { start: subMonths(new Date(), 5), end: new Date() };
    const monthsInInterval = eachMonthOfInterval(interval);

    const monthlyData = monthsInInterval.map(monthDate => ({
        month: format(monthDate, 'MMM'),
        year: format(monthDate, 'yyyy'),
        income: 0,
        expense: 0,
    }));

    transactions.forEach((tx) => {
      const txMonth = format(new Date(tx.transactionDate), 'MMM');
      const txYear = format(new Date(tx.transactionDate), 'yyyy');
      const monthData = monthlyData.find(
        (d) => d.month === txMonth && d.year === txYear
      );

      if (monthData) {
        if (tx.transactionType === 'credit') {
          monthData.income += tx.amount;
        } else if (tx.transactionType === 'debit') {
          monthData.expense += tx.amount;
        }
      }
    });

    return monthlyData;
  }, [transactions, from, to]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Income & Expense Overview</CardTitle>
        <CardDescription>
            {dateRange?.from && dateRange.to ? 'For the selected period' : 'Last 6 months'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-[300px] w-full" />
        ) : (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickFormatter={(value) => `GH₵${value / 1000}k`} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <Bar
                  dataKey="income"
                  fill={chartConfig.income.color}
                  radius={4}
                />
                <Bar
                  dataKey="expense"
                  fill={chartConfig.expense.color}
                  radius={4}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
