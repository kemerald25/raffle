import Link from 'next/link';
import { Rocket } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
    return (
        <header className="py-4 px-4 sm:px-6 border-b sticky top-0 bg-background/95 backdrop-blur-sm z-10">
            <div className="container mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-lg font-headline text-primary transition-transform hover:scale-105">
                    <Rocket className="h-6 w-6" />
                    Raffle Rocket
                </Link>
                <Button asChild variant="ghost">
                    <Link href="/admin">
                        Admin Panel
                    </Link>
                </Button>
            </div>
        </header>
    );
}
