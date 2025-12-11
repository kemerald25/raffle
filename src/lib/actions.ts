'use server';

import { db } from './firebase-admin';
import { collection, addDoc, getDocs, doc, setDoc, getDoc, query, where, limit, serverTimestamp, getCountFromServer } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import type { RaffleEntry } from './types';
import { sendTicketEmail } from '@/ai/flows/send-email-flow';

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

        // Send email to user
        const emailResult = await sendTicketEmail({ name, email, ticketId });
        console.log('Email sending simulated. For a real app, integrate an email service here.');
        console.log('Generated Email Subject:', emailResult.subject);
        console.log('Generated Email Body:', emailResult.body);
        
        revalidatePath('/');
        revalidatePath('/admin');
        return { ticketId };
    } catch (error) {
        console.error("Error entering raffle: ", error);
        if (error instanceof Error && (error.message.includes('permission-denied') || error.message.includes('PERMISSION_DENIED'))) {
            return { error: 'Firestore Security Rules are denying access. Please ensure your rules are configured correctly.' };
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
        const winner = await getWinner();
        if (winner) {
            return { error: 'A winner has already been drawn.' };
        }

        const entriesCollection = collection(db, 'raffle_entries');
        const entriesSnapshot = await getDocs(entriesCollection);

        if (entriesSnapshot.empty) {
            return { error: 'There are no entries to draw from.' };
        }

        const entries = entriesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as RaffleEntry[];
        
        const randomIndex = Math.floor(Math.random() * entries.length);
        const winningEntry = entries[randomIndex];

        const winnerDocRef = doc(db, 'raffle_meta', 'winner');
        await setDoc(winnerDocRef, winningEntry);

        revalidatePath('/');
        revalidatePath('/admin');

        return { winner: winningEntry };
    } catch (error) {
        console.error("Error drawing winner: ", error);
        return { error: 'An unexpected error occurred while drawing the winner.' };
    }
}
