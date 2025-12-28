"use client";

import { useMemo } from 'react';
import { collection, query, orderBy } from "firebase/firestore";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
  import { Badge } from "@/components/ui/badge";
  import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
  import { Skeleton } from '@/components/ui/skeleton';
  import type { Complaint } from '@/lib/types';


export default function ComplaintHistory() {
    const { user } = useUser();
    const firestore = useFirestore();

    const complaintsQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(
            collection(firestore, `users/${user.uid}/complaints`),
            orderBy("submissionDate", "desc")
        );
    }, [firestore, user]);

    const { data: complaints, isLoading } = useCollection<Complaint>(complaintsQuery);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Complaint History</CardTitle>
                <CardDescription>
                    Track the status of your submitted complaints.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                ) : (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Subject</TableHead>
                            <TableHead>Date Submitted</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {complaints && complaints.length > 0 ? (
                            complaints.map((complaint) => (
                                <TableRow key={complaint.id}>
                                    <TableCell className="font-medium">{complaint.complaintType}</TableCell>
                                    <TableCell>{new Date(complaint.submissionDate).toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={complaint.status === 'Resolved' ? 'secondary' : complaint.status === 'Open' ? 'default' : 'outline'}>
                                            {complaint.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={3} className="h-24 text-center">
                                    No complaints found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
                )}
            </CardContent>
        </Card>
    )
}
