'use server';

import { db } from './firebase';
import { collection, addDoc, getDocs, doc, setDoc, getDoc, query, where, limit, serverTimestamp, getCountFromServer } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import type { RaffleEntry } from './types';

const RaffleSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
});

function generateTicketId(): string {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export async function enterRaffle(values: { name: string; email: string }): Promise<{ ticketId?: string; error?: string }> {
    const validation = RaffleSchema.safeParse(values);
    if (!validation.success) {
        return { error: 'Invalid data provided. Please check your inputs.' };
    }

    const { name, email } = validation.data;

    try {
        const winner = await getWinner();
        if (winner) {
            return { error: 'The raffle has already ended.' };
        }

        const entriesCollection = collection(db, 'raffle_entries');
        
        const existingEntryQuery = query(entriesCollection, where("email", "==", email), limit(1));
        const existingEntrySnapshot = await getDocs(existingEntryQuery);
        if (!existingEntrySnapshot.empty) {
            return { error: 'This email address has already been used to enter the raffle.' };
        }

        const ticketId = generateTicketId();

        await addDoc(entriesCollection, {
            name,
            email,
            ticketId,
            createdAt: serverTimestamp()
        });
        
        revalidatePath('/');
        revalidatePath('/admin');
        return { ticketId };
    } catch (error) {
        console.error("Error entering raffle: ", error);
        if (error instanceof Error && (error.message.includes('permission-denied') || error.message.includes('PERMISSION_DENIED'))) {
            return { error: 'Firestore Security Rules are denying access. Please ensure your rules allow "create" on the "raffle_entries" collection.' };
        }
        return { error: 'A server error occurred. Please try again later.' };
    }
}

export async function getEntriesCount(): Promise<number> {
    try {
        const entriesCollection = collection(db, 'raffle_entries');
        const snapshot = await getCountFromServer(entriesCollection);
        return snapshot.data().count;
    } catch (error) {
        console.error("Error getting entries count: ", error);
        return 0;
    }
}

export async function getWinner(): Promise<RaffleEntry | null> {
    try {
        const winnerDocRef = doc(db, 'raffle_meta', 'winner');
        const winnerDoc = await getDoc(winnerDocRef);
        
        if (winnerDoc.exists()) {
            // Note: Timestamps will be unconverted. For client-side display,
            // they need to be converted to Date objects.
            return winnerDoc.data() as RaffleEntry;
        }
        return null;
    } catch (error) {
        console.error("Error getting winner: ", error);
        return null;
    }
}

export async function drawWinner(): Promise<{ winner?: RaffleEntry; error?: string }> {
    try {
        const currentWinner = await getWinner();
        if (currentWinner) {
            return { error: 'A winner has already been drawn.' };
        }

        const entriesCollection = collection(db, 'raffle_entries');
        const entriesSnapshot = await getDocs(entriesCollection);

        if (entriesSnapshot.empty) {
            return { error: 'There are no entries to draw from.' };
        }

        const entries = entriesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as (RaffleEntry & {id: string})[];
        
        const randomIndex = Math.floor(Math.random() * entries.length);
        const winningEntry = entries[randomIndex];

        const winnerDocRef = doc(db, 'raffle_meta', 'winner');
        // The winning entry object doesn't need the internal `id` field
        const { id, ...winnerData } = winningEntry;
        await setDoc(winnerDocRef, winnerData);

        revalidatePath('/');
        revalidatePath('/admin');

        return { winner: winningEntry };
    } catch (error) {
        console.error("Error drawing winner: ", error);
        if (error instanceof Error && (error.message.includes('permission-denied') || error.message.includes('PERMISSION_DENIED'))) {
             return { error: 'Firestore Security Rules are denying access. Make sure the rules allow "write" on "raffle_meta/winner".' };
        }
        return { error: 'An unexpected error occurred while drawing the winner.' };
    }
}
