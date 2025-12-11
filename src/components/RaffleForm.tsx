"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { enterRaffle } from '@/lib/actions';
import { Loader2, Ticket } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
});

export function RaffleForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const result = await enterRaffle(values);
      if (result.error) {
        throw new Error(result.error);
      }
      setSubmittedTicket(result.ticketId!);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: (error as Error).message || "Could not enter the raffle. Please try again.",
      });
      setIsLoading(false);
    }
  }

  const handleDialogClose = () => {
    setSubmittedTicket(null);
    setIsLoading(false);
    form.reset();
    router.refresh();
  }

  return (
    <>
      <AlertDialog open={!!submittedTicket} onOpenChange={handleDialogClose}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center">
              <Ticket className="h-16 w-16 text-primary" />
            </div>
            <AlertDialogTitle className="text-center text-2xl font-bold font-headline">You're in!</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Thank you for entering. Your unique ticket ID is:
              <p className="font-mono text-lg font-bold bg-primary/10 text-primary py-2 px-4 rounded-md inline-block my-2">
                {submittedTicket}
              </p>
              We'll announce the winner here soon. Good luck!
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogAction onClick={handleDialogClose}>
            Close
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="you@example.com" {...field} />
                </FormControl>
                <FormDescription>We'll only use this to notify you if you win.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isLoading} size="lg">
            {isLoading ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>
            ) : (
              <>Get My Free Ticket</>
            )}
          </Button>
        </form>
      </Form>
    </>
  );
}
