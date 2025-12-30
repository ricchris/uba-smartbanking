
'use client';

import { useMemo } from 'react';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { User } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const getInitials = (name: string | null | undefined) => {
    if (!name) return '';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

export default function AllUsersTab() {
  const firestore = useFirestore();

  const usersQuery = useMemoFirebase(() => {
    return query(
      collection(firestore, 'users'),
      orderBy('createdAt', 'desc')
    );
  }, [firestore]);

  const { data: users, isLoading } = useCollection<User>(usersQuery);

  return (
    <Card>
      <CardHeader>
          <CardTitle className="font-headline">All Users</CardTitle>
          <CardDescription>A list of all users who have registered on the platform.</CardDescription>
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
                          <TableHead>User</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Member Since</TableHead>
                          <TableHead>User ID</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {users && users.length > 0 ? (
                          users.map((user) => (
                              <TableRow key={user.id}>
                                  <TableCell>
                                    <div className="flex items-center gap-3">
                                      <Avatar className="h-9 w-9">
                                        <AvatarImage src={user.photoURL} alt={user.firstName} />
                                        <AvatarFallback>{getInitials(`${user.firstName} ${user.lastName}`)}</AvatarFallback>
                                      </Avatar>
                                      <div className="font-medium">{user.firstName} {user.lastName}</div>
                                    </div>
                                  </TableCell>
                                  <TableCell>{user.email}</TableCell>
                                  <TableCell>{format(new Date(user.createdAt), 'MMM d, yyyy')}</TableCell>
                                  <TableCell className="font-mono text-xs">{user.id}</TableCell>
                              </TableRow>
                          ))
                      ) : (
                          <TableRow>
                              <TableCell colSpan={4} className="h-24 text-center">
                                  No users found.
                              </TableCell>
                          </TableRow>
                      )}
                  </TableBody>
              </Table>
            </div>
          )}
      </CardContent>
    </Card>
  );
}
