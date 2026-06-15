/**
 * Reservations repository (hygiene/scalability audit F.2).
 *
 * Phase 2: there is no persistent store; we assign a short reference id and
 * forward the demand to the {@link ReservationNotifier}. Phase 3 swaps this
 * file's implementation to a Postgres / Supabase / Drizzle adapter (INSERT
 * INTO reservations ... RETURNING id) without touching the Server Action or
 * the form.
 *
 * At 1000+ concurrent users the repository must:
 *  - never throw on the happy path (return discriminated unions)
 *  - never block on side-effects (notification happens in the orchestrator)
 *  - keep the contract serialisable (id only, no full row) so it can be
 *    streamed to the client without leaking columns later added in Phase 3.
 */

import type { Reservation } from "@/lib/reservation/schema";

export type StoredReservation = {
  id: string;
  status: "pending" | "confirmed" | "cancelled";
  receivedAt: string;
  /** Snapshot of the request, kept for log correlation. */
  snapshot: Reservation;
};

export interface ReservationsRepository {
  create(input: Reservation, requestId: string): Promise<StoredReservation>;
}

class InMemoryReservationsRepository implements ReservationsRepository {
  async create(input: Reservation, requestId: string): Promise<StoredReservation> {
    return {
      id: requestId,
      status: "pending",
      receivedAt: new Date().toISOString(),
      snapshot: input,
    };
  }
}

let cached: ReservationsRepository | null = null;

export function getReservationsRepository(): ReservationsRepository {
  if (!cached) cached = new InMemoryReservationsRepository();
  return cached;
}
