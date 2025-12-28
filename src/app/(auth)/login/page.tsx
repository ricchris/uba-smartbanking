import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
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
            LENO SmartBank
          </span>
        </div>
        <CardTitle className="text-2xl font-headline">Login</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
            />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <Link href="#" className="ml-auto inline-block text-sm underline">
                Forgot your password?
              </Link>
            </div>
            <Input id="password" type="password" required />
          </div>
          <Button type="submit" className="w-full" asChild>
            <Link href="/dashboard">Login</Link>
          </Button>
          <Button variant="outline" className="w-full">
            Login with Biometrics
          </Button>
        </div>
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="underline">
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
