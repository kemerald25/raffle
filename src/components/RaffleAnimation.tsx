"use client";

import { useEffect, useState } from "react";
import { Ticket } from "lucide-react";

export function RaffleAnimation() {
    const [currentTicket, setCurrentTicket] = useState("000000");

    useEffect(() => {
        const interval = setInterval(() => {
            const randomTicket = Math.floor(Math.random() * 900000) + 100000;
            setCurrentTicket(randomTicket.toString());
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center space-y-4 p-8 bg-background rounded-lg">
            <h3 className="text-xl font-headline text-primary animate-pulse">Drawing a winner...</h3>
            <div className="flex items-center space-x-4 p-4 border-2 border-dashed border-accent rounded-lg bg-accent/5">
                <Ticket className="h-10 w-10 text-accent" />
                <p className="text-4xl font-mono font-bold text-accent tracking-widest w-[160px] text-center">
                    {currentTicket}
                </p>
            </div>
            <p className="text-sm text-muted-foreground">Good luck to all participants!</p>
        </div>
    );
}
