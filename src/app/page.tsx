import { getWinner, getEntriesCount } from '@/lib/actions';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { RaffleForm } from '@/components/RaffleForm';
import { WinnerDisplay } from '@/components/WinnerDisplay';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket } from 'lucide-react';
import Image from 'next/image';

export default async function Home() {
  const winner = await getWinner();
  const entriesCount = await getEntriesCount();
  const heroImage = placeholderImages.find(p => p.id === 'rocket-launch');

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium font-headline">
            The Ultimate Raffle Experience
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary">
            Raffle Rocket
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
            Your chance to win big is just a click away! Enter our exclusive raffle for a chance to win amazing offline rewards. It's simple, fast, and fair.
          </p>
          <div className="flex items-center justify-center md:justify-start space-x-4 text-foreground pt-4">
            <Ticket className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold">{entriesCount.toLocaleString()}</span>
            <span className="text-muted-foreground">tickets entered so far!</span>
          </div>
        </div>
        <div className="flex justify-center items-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={600}
              height={400}
              className="rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
        </div>
      </div>

      <div className="mt-20 md:mt-28">
        {winner ? (
          <WinnerDisplay winner={winner} />
        ) : (
          <Card className="max-w-2xl mx-auto shadow-lg border">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-headline">Get Your Ticket!</CardTitle>
              <CardDescription>Enter your name and email below to join the draw.</CardDescription>
            </CardHeader>
            <CardContent>
              <RaffleForm />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
