'use client';

import { useMemo } from 'react';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { ComplianceReport } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

export default function AdminDashboardPage() {
  const firestore = useFirestore();

  const reportsQuery = useMemoFirebase(() => {
    return query(
      collection(firestore, 'complianceReports'),
      orderBy('generatedDate', 'desc')
    );
  }, [firestore]);

  const { data: reports, isLoading } = useCollection<ComplianceReport>(reportsQuery);

  return (
    <div className="flex flex-col gap-6">
       <h1 className="text-3xl font-headline font-bold tracking-tight">
        Admin Dashboard
      </h1>
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">All Compliance Reports</CardTitle>
            <CardDescription>A centralized view of all compliance reports generated across the platform.</CardDescription>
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
              <div className="relative w-full overflow-auto rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Report ID</TableHead>
                            <TableHead>Report Type</TableHead>
                            <TableHead>Generated On</TableHead>
                            <TableHead>Findings</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {reports && reports.length > 0 ? (
                            reports.map((report) => (
                                <TableRow key={report.id}>
                                    <TableCell className="font-mono text-xs">{report.id}</TableCell>
                                    <TableCell>{report.reportType}</TableCell>
                                    <TableCell>{format(new Date(report.generatedDate), 'MMM d, yyyy, h:mm a')}</TableCell>
                                    <TableCell className="max-w-xs truncate">{report.findings}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="h-24 text-center">
                                    No compliance reports have been generated yet.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
              </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
