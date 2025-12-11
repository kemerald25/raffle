import type { Timestamp } from "firebase/firestore";

export interface RaffleEntry {
  id: string;
  name: string;
  email: string;
  ticketId: string;
  createdAt: Timestamp;
}
