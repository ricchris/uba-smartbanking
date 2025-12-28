
"use client"

import { useMemo } from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { collectionGroup, query, where, orderBy } from "firebase/firestore"
import { format, subMonths } from 'date-fns'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import type { Transaction } from "@/lib/types"
import { Skeleton } from "@/components/ui/skeleton"

const chartConfig = {
  income: {
    label: "Income",
    color: "hsl(var(--chart-1))",
  },
  expense: {
    label: "Expense",
    color: "hsl(var(--chart-2))",
  },
}

export default function ActivityChart() {
  const { user } = useUser();
  const firestore = useFirestore();

  const sixMonthsAgo = useMemo(() => subMonths(new Date(), 6), []);

  const transactionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collectionGroup(firestore, 'transactions'),
      where('userId', '==', user.uid),
      where('transactionDate', '>=', sixMonthsAgo.toISOString()),
      orderBy('transactionDate', 'desc')
    );
  }, [firestore, user, sixMonthsAgo]);

  const { data: transactions, isLoading } = useCollection<Transaction>(transactionsQuery);

  const chartData = useMemo(() => {
    if (!transactions) return [];

    const monthlyData = Array.from({ length: 6 }).map((_, i) => {
      const monthDate = subMonths(new Date(), 5 - i);
      return {
        month: format(monthDate, 'MMM'),
        year: format(monthDate, 'yyyy'),
        income: 0,
        expense: 0,
      };
    }).reverse();


    transactions.forEach(tx => {
      const txMonth = format(new Date(tx.transactionDate), 'MMM');
      const txYear = format(new Date(tx.transactionDate), 'yyyy');
      const monthData = monthlyData.find(d => d.month === txMonth && d.year === txYear);

      if (monthData) {
        if (tx.transactionType === 'credit') {
          monthData.income += tx.amount;
        } else if (tx.transactionType === 'debit') {
          monthData.expense += tx.amount;
        }
      }
    });

    return monthlyData.reverse();
  }, [transactions]);


  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Income & Expense Overview</CardTitle>
        <CardDescription>Last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
      {isLoading ? (
        <Skeleton className="h-[300px] w-full" />
      ) : (
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickFormatter={(value) => `₦${value/1000}k`}/>
                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                    <Bar dataKey="income" fill={chartConfig.income.color} radius={4} />
                    <Bar dataKey="expense" fill={chartConfig.expense.color} radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      )}
      </CardContent>
    </Card>
  )
}
