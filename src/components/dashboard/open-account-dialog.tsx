
'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { collection } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { generateAccountNumber } from '@/lib/utils';
import React from 'react';

const openAccountSchema = z.object({
  accountType: z.enum(['Checking', 'Student'], {
    required_error: 'Please select an account type.',
  }),
  initialDeposit: z.coerce
    .number()
    .min(0, 'Initial deposit cannot be negative.')
    .optional(),
});

type OpenAccountFormValues = z.infer<typeof openAccountSchema>;

export function OpenAccountDialog({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const form = useForm<OpenAccountFormValues>({
    resolver: zodResolver(openAccountSchema),
  });

  async function onSubmit(data: OpenAccountFormValues) {
    if (!user || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be logged in to open an account.',
      });
      return;
    }
    setIsSubmitting(true);

    try {
      const accountsRef = collection(firestore, `users/${user.uid}/accounts`);
      const newAccount = {
        userId: user.uid,
        accountType: data.accountType,
        balance: data.initialDeposit || 0,
        currency: 'GHS',
        accountNumber: generateAccountNumber(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Use the non-blocking function with error handling
      await addDocumentNonBlocking(accountsRef, newAccount);

      toast({
        title: 'Account Creation Submitted!',
        description: `Your new ${data.accountType} account is being created.`,
      });

      form.reset();
      setIsOpen(false);
    } catch (error) {
      // The error is now caught and re-thrown by the global listener,
      // so a generic toast here is a fallback.
      console.error('Failed to submit account creation:', error);
      toast({
        variant: 'destructive',
        title: 'Failed to Submit Request',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Open a New Bank Account</DialogTitle>
          <DialogDescription>
            Choose an account type and make an optional initial deposit.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="accountType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an account type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Checking">Checking Account</SelectItem>
                      <SelectItem value="Student">Student Account</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="initialDeposit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Initial Deposit (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="0.00"
                      {...field}
                      onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Create Account
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
