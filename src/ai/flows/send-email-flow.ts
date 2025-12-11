'use server';
/**
 * @fileOverview A flow for generating a raffle confirmation email.
 *
 * - sendTicketEmail - A function that generates the email content.
 * - SendTicketEmailInput - The input type for the sendTicketEmail function.
 * - SendTicketEmailOutput - The return type for the sendTicketEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SendTicketEmailInputSchema = z.object({
  name: z.string().describe('The name of the raffle participant.'),
  email: z.string().email().describe('The email address of the participant.'),
  ticketId: z.string().describe('The unique ticket ID for the participant.'),
});
export type SendTicketEmailInput = z.infer<typeof SendTicketEmailInputSchema>;

const SendTicketEmailOutputSchema = z.object({
  subject: z.string().describe('The subject line of the email.'),
  body: z.string().describe('The HTML body of the email.'),
});
export type SendTicketEmailOutput = z.infer<
  typeof SendTicketEmailOutputSchema
>;

export async function sendTicketEmail(
  input: SendTicketEmailInput
): Promise<SendTicketEmailOutput> {
  return sendTicketEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sendTicketEmailPrompt',
  input: {schema: SendTicketEmailInputSchema},
  output: {schema: SendTicketEmailOutputSchema},
  prompt: `You are an assistant for the "Raffle Rocket" platform. Your task is to generate a friendly and exciting confirmation email for a new raffle participant.

The user's name is {{name}} and their ticket ID is {{ticketId}}.

Generate a subject and an HTML body for the email. The tone should be enthusiastic and encouraging. Make sure to include the user's name and their ticket ID prominently.

Here is an example structure:

Subject: You're In! Your Raffle Rocket Ticket is Here!

Body:
<p>Hi {{name}},</p>
<p>Get ready for launch! You've successfully entered the Raffle Rocket draw. Your official ticket ID is:</p>
<h2>{{ticketId}}</h2>
<p>Keep this safe! We'll be announcing the winner right here on the website soon.</p>
<p>Thanks for participating, and good luck!</p>
<p>The Raffle Rocket Team</p>
`,
});

const sendTicketEmailFlow = ai.defineFlow(
  {
    name: 'sendTicketEmailFlow',
    inputSchema: SendTicketEmailInputSchema,
    outputSchema: SendTicketEmailOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
