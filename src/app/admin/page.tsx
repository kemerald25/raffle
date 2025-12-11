import { getEntriesCount, getWinner } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DrawButton } from './DrawButton';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, Trophy } from 'lucide-react';

export default async function AdminPage() {
    const entriesCount = await getEntriesCount();
    const winner = await getWinner();

    return (
        <div className="min-h-[calc(100vh-130px)] bg-background flex items-center justify-center p-4">
            <Card className="w-full max-w-md text-center shadow-lg">
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Admin Panel</CardTitle>
                    <CardDescription>Raffle Rocket Control Center</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {winner ? (
                        <div className="space-y-4 p-4 rounded-lg bg-primary/5">
                            <Trophy className="mx-auto h-16 w-16 text-accent" />
                            <h3 className="text-2xl font-bold">The Winner has been drawn!</h3>
                            <p>
                                Winner: <span className="font-bold text-primary">{winner.name}</span>
                            </p>
                            <p>
                                Ticket ID: <span className="font-mono bg-primary/10 px-2 py-1 rounded-md">{winner.ticketId}</span>
                            </p>
                            <Button asChild className="mt-4">
                                <Link href="/">
                                    <Home className="mr-2 h-4 w-4" />
                                    View Winner Announcement
                                </Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <p className="text-lg">
                                There are currently <span className="font-bold text-primary text-2xl">{entriesCount}</span> entries in the raffle.
                            </p>
                            <p className="text-muted-foreground text-sm">
                                When you are ready, click the button below to randomly select a winner. This action cannot be undone.
                            </p>
                            <DrawButton entriesCount={entriesCount} />
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
