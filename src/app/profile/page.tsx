'use client';

import {
  useUser,
  useFirestore,
  useDoc,
  useMemoFirebase,
} from '@/firebase';
import { doc } from 'firebase/firestore';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';

export default function ProfilePage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );

  const { data: userProfile, isLoading } = useDoc<any>(userDocRef);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const InfoRow = ({
    label,
    value,
    isLoading,
  }: {
    label: string;
    value: string | undefined;
    isLoading: boolean;
  }) => (
    <div className="flex justify-between py-3 border-b">
      <span className="text-sm text-muted-foreground">{label}</span>
      {isLoading ? (
        <Skeleton className="h-5 w-40" />
      ) : (
        <span className="text-sm font-medium">{value || 'Not provided'}</span>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-headline font-bold tracking-tight">
        My Profile
      </h1>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            {isLoading ? (
              <Skeleton className="h-16 w-16 rounded-full" />
            ) : (
              <Avatar className="h-16 w-16">
                <AvatarImage
                  src={user?.photoURL || ''}
                  alt={userProfile?.firstName || ''}
                />
                <AvatarFallback>
                  {getInitials(user?.displayName)}
                </AvatarFallback>
              </Avatar>
            )}
            <div className="grid gap-1">
              {isLoading ? (
                <>
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-4 w-48" />
                </>
              ) : (
                <>
                  <CardTitle className="text-xl">
                    {userProfile?.firstName} {userProfile?.lastName}
                  </CardTitle>
                  <CardDescription>{userProfile?.email}</CardDescription>
                </>
              )}
            </div>
            <Button
              variant="outline"
              className="ml-auto"
              onClick={() => router.push('/settings')}
            >
              Edit Profile
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <InfoRow
              label="Full Name"
              value={`${userProfile?.firstName || ''} ${
                userProfile?.lastName || ''
              }`}
              isLoading={isLoading}
            />
            <InfoRow
              label="Email Address"
              value={userProfile?.email}
              isLoading={isLoading}
            />
            <InfoRow
              label="Phone Number"
              value={userProfile?.phoneNumber}
              isLoading={isLoading}
            />
            <InfoRow
              label="Date of Birth"
              value={
                userProfile?.dateOfBirth
                  ? format(new Date(userProfile.dateOfBirth), 'MMMM d, yyyy')
                  : undefined
              }
              isLoading={isLoading}
            />
            <InfoRow
              label="Address"
              value={userProfile?.address}
              isLoading={isLoading}
            />
             <InfoRow
              label="Member Since"
              value={
                userProfile?.createdAt
                  ? format(new Date(userProfile.createdAt), 'MMMM d, yyyy')
                  : undefined
              }
              isLoading={isLoading}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
