"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { collection, doc } from "firebase/firestore"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase"

const formSchema = z.object({
  subject: z.string().min(10, {
    message: "Subject must be at least 10 characters.",
  }),
  description: z.string().min(20, {
    message: "Description must be at least 20 characters.",
  }),
})

export function ComplaintForm() {
    const { toast } = useToast()
    const { user } = useUser();
    const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: "",
      description: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user || !firestore) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "You must be logged in to submit a complaint.",
      });
      return;
    }

    const complaintsRef = collection(firestore, `users/${user.uid}/complaints`);
    const newComplaint = {
      userId: user.uid,
      complaintType: values.subject, // Using subject as complaintType for schema consistency
      description: values.description,
      submissionDate: new Date().toISOString(),
      status: "Open",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      resolutionDetails: "", // default empty value
    };

    addDocumentNonBlocking(complaintsRef, newComplaint);

    toast({
        title: "Complaint Submitted",
        description: "Your complaint has been received. We will get back to you shortly.",
    })
    form.reset();
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">Submit a Complaint</CardTitle>
            <CardDescription>
                We are sorry for the inconvenience. Please describe your issue below.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Failed POS Transaction" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Please provide a detailed description of the issue..."
                        className="min-h-[120px]"
                        {...field}
                        />
                    </FormControl>
                     <FormDescription>
                        Include transaction IDs, dates, and amounts if applicable.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit">Submit Complaint</Button>
            </form>
            </Form>
        </CardContent>
    </Card>

  )
}
