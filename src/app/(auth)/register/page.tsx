'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore } from '@/firebase';
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { doc, collection, writeBatch, serverTimestamp, Timestamp } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { generateAccountNumber } from '@/lib/utils';
import { subDays } from 'date-fns';
import { ClientOnly } from '@/components/ClientOnly';

const registerSchema = z.object({
  firstName: z.string().min(2, { message: 'First name must be at least 2 characters' }),
  lastName: z.string().min(2, { message: 'Last name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type RegisterSchema = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit: SubmitHandler<RegisterSchema> = async (data) => {
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );
      const user = userCredential.user;

      const fullName = `${data.firstName} ${data.lastName}`;
      await updateProfile(user, { displayName: fullName });

      // Use a batch write to perform multiple operations atomically
      const batch = writeBatch(firestore);

      // 1. Create user document
      const userRef = doc(firestore, 'users', user.uid);
      const userData = {
        id: user.uid,
        firstName: data.firstName,
        lastName: data.lastName,
        email: user.email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        phoneNumber: '',
        dateOfBirth: '',
        address: '',
        photoURL: '',
      };
      batch.set(userRef, userData);

      // 2. Create a default Checking account
      const checkingAccountRef = doc(collection(firestore, `users/${user.uid}/accounts`));
      const checkingAccountData = {
        id: checkingAccountRef.id,
        userId: user.uid,
        accountType: 'Checking',
        balance: 1000,
        currency: 'GHS',
        accountNumber: generateAccountNumber(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      batch.set(checkingAccountRef, checkingAccountData);
      
      // 3. Create a default Savings account
      const savingsAccountRef = doc(collection(firestore, `users/${user.uid}/accounts`));
      const savingsAccountData = {
        id: savingsAccountRef.id,
        userId: user.uid,
        accountType: 'Savings',
        balance: 5000,
        currency: 'GHS',
        accountNumber: generateAccountNumber(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      batch.set(savingsAccountRef, savingsAccountData);

      // 4. Create welcome transactions for the checking account
      const transactionsRefChecking = collection(firestore, `users/${user.uid}/accounts/${checkingAccountRef.id}/transactions`);
      
      const welcomeDepositRef = doc(transactionsRefChecking);
      const welcomeDeposit = {
          id: welcomeDepositRef.id,
          accountId: checkingAccountRef.id,
          amount: 1000,
          currency: 'GHS',
          description: 'Welcome Bonus',
          status: 'Completed',
          transactionDate: serverTimestamp(),
          transactionType: 'credit',
          category: 'Deposit',
          userId: user.uid, 
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
      };
      batch.set(welcomeDepositRef, welcomeDeposit);

      const samplePaymentRef = doc(transactionsRefChecking);
      const samplePayment = {
        id: samplePaymentRef.id,
        accountId: checkingAccountRef.id,
        amount: 95,
        currency: 'GHS',
        description: 'Netflix Subscription',
        status: 'Completed',
        transactionDate: Timestamp.fromDate(subDays(new Date(), 2)),
        transactionType: 'debit',
        category: 'Subscription',
        userId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      batch.set(samplePaymentRef, samplePayment);

      // 5. Create welcome transactions for the savings account
      const transactionsRefSavings = collection(firestore, `users/${user.uid}/accounts/${savingsAccountRef.id}/transactions`);
      const savingsDepositRef = doc(transactionsRefSavings);
      const savingsDeposit = {
          id: savingsDepositRef.id,
          accountId: savingsAccountRef.id,
          amount: 5000,
          currency: 'GHS',
          description: 'Initial Savings Deposit',
          status: 'Completed',
          transactionDate: serverTimestamp(),
          transactionType: 'credit',
          category: 'Deposit',
          userId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
      };
      batch.set(savingsDepositRef, savingsDeposit);

      // Commit the batch
      await batch.commit();

      toast({
        title: 'Registered Successfully',
        description: 'Your accounts and initial transactions are set up. Please log in.',
      });
      router.push('/login');

    } catch (error: any) {
      console.error('Registration failed:', error);
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description:
          error.code === 'auth/email-already-in-use'
            ? 'This email is already registered.'
            : 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <svg
            className="h-8 w-8 text-primary"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12.38 16.44H9.3V18H14.88V16.44L12.38 13.08V10.38C13.25 10.15 13.88 9.35 13.88 8.44C13.88 7.33 13.05 6.5 12 6.5C10.95 6.5 10.12 7.33 10.12 8.44C10.12 9.35 10.75 10.15 11.62 10.38V12.18L9.3 15.3V12.9H7.88V14.63L10.39 11.27V10.12C9.48 9.8 8.88 8.9 8.88 7.94C8.88 6.59 9.89 5.5 11.25 5.5C12.61 5.5 13.62 6.59 13.62 7.94C13.62 8.9 13.02 9.8 12.13 10.12V12.45L14.88 15.81V6H9.3V7.56H7.88V6C7.88 5.17 8.51 4.5 9.3 4.5H14.88C15.67 4.5 16.3 5.17 16.3 6V16.19L12.38 16.44Z"
            />
          </svg>
          <span className="font-headline text-xl font-bold text-foreground">
            UBA SmartBank
          </span>
        </div>
        <CardTitle className="text-2xl font-headline">Create Account</CardTitle>
        <CardDescription>
          Enter your information to create a real-life bank account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="first-name">First name</Label>
              <Input
                id="first-name"
                placeholder="John"
                {...register('firstName')}
              />
              {errors.firstName && (
                <p className="text-xs text-destructive">
                  {errors.firstName.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="last-name">Last name</Label>
              <Input
                id="last-name"
                placeholder="Doe"
                {...register('lastName')}
              />
              {errors.lastName && (
                <p className="text-xs text-destructive">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <ClientOnly>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...register('email')}
                autoComplete="off"
                spellCheck={false}
              />
            </ClientOnly>
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <ClientOnly>
              <Input
                id="password"
                type="password"
                {...register('password')}
                autoComplete="off"
              />
            </ClientOnly>
            {errors.password && (
              <p className="text-xs text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              'Create an account'
            )}
          </Button>
        </form>
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline">
            Login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
