"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { drawWinner } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { RaffleAnimation } from '@/components/RaffleAnimation';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function DrawButton({ entriesCount }: { entriesCount: number }) {
    const [isDrawing, setIsDrawing] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const handleDraw = async () => {
        setIsDrawing(true);

        // Simulate drawing animation for suspense
        setTimeout(async () => {
            try {
                const result = await drawWinner();
                if (result.error) {
                    throw new Error(result.error);
                }
                toast({
                    title: '🎉 Winner Drawn! 🎉',
                    description: `Congratulations to ${result.winner?.name}! The page will now refresh.`,
                });
                router.refresh();
            } catch (error) {
                toast({
                    variant: 'destructive',
                    title: 'Drawing Failed',
                    description: (error as Error).message || 'Could not draw a winner. Please try again.',
                });
                setIsDrawing(false);
            }
        }, 5000); // 5 seconds for animation
    };

    if (isDrawing) {
        return <RaffleAnimation />;
    }

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button disabled={entriesCount === 0} className="w-full" size="lg">
                    Draw The Winner Now
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will permanently draw a winner from the {entriesCount} current entries. This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDraw}>
                        Yes, Draw Winner
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
