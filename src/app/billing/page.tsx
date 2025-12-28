'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-headline font-bold tracking-tight">
        Billing
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Plan</CardTitle>
          <CardDescription>
            You are currently on the UBA SmartBank Free tier.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 rounded-lg border bg-muted p-4">
            <p className="text-sm text-muted-foreground">
              Enjoy unlimited transactions, support, and reports.
            </p>
          </div>
          <Button disabled>Upgrade Plan</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>
            The payment method associated with your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 rounded-lg border bg-muted p-4">
            <div className="font-mono text-sm">•••• •••• •••• 4242</div>
            <div className="ml-auto text-sm text-muted-foreground">
              Expires 12/26
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
