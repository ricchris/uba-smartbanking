
'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { collectionGroup, query } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { columns } from "@/components/transactions/columns";
import { DataTable } from "@/components/transactions/data-table";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Transaction } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function AllTransactionsTab() {
  const firestore = useFirestore();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const transactionsQuery = useMemoFirebase(() => {
    return query(collectionGroup(firestore, 'transactions'));
  }, [firestore]);

  const { data: transactions, isLoading } = useCollection<Transaction>(transactionsQuery);

  const filteredTransactions = useMemo(() => {
    if (!transactions) return [];
    if (!searchQuery) return transactions;
    return transactions.filter(transaction => 
      transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.userId.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [transactions, searchQuery]);

  return (
    <Card>
      <CardHeader>
          <CardTitle className="font-headline">All Transactions</CardTitle>
          <CardDescription>A complete log of every transaction across the platform.</CardDescription>
      </CardHeader>
      <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <DataTable columns={columns} data={filteredTransactions || []} />
          )}
      </CardContent>
    </Card>
  );
}
