"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from "lucide-react";
import type { RaffleEntry } from '@/lib/types';
import Confetti from './Confetti';

export function WinnerDisplay({ winner }: { winner: RaffleEntry }) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // useEffect runs only on the client, so this is safe.
    setShowConfetti(true);
  }, []);

  return (
    <div className="relative">
      {showConfetti && <Confetti />}
      <Card className="max-w-2xl mx-auto text-center shadow-2xl border-2 border-accent overflow-hidden">
        <CardHeader className="bg-accent/10 pt-8">
          <Trophy className="mx-auto h-20 w-20 text-accent animate-pulse" />
          <CardTitle className="text-4xl font-headline text-accent mt-4">
            We Have a Winner!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 py-8">
          <p className="text-muted-foreground text-lg">
            Congratulations to our lucky winner:
          </p>
          <p className="text-4xl font-bold text-primary font-headline">
            {winner.name}
          </p>
          <p className="text-muted-foreground">
            With ticket number:
          </p>
          <p className="font-mono text-lg font-bold bg-accent/10 text-accent py-2 px-4 rounded-md inline-block">
            {winner.ticketId}
          </p>
          <p className="text-sm text-muted-foreground pt-4">
            The winner will be contacted via email. Thank you all for participating!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
