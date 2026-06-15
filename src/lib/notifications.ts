/**
 * Notifier abstraction (hygiene/scalability audit F.3).
 *
 * Today: the reservation Server Action wires Resend directly through
 * `sendReservationEmail`. This module exposes the audit-mandated `Notifier`
 * interface and resolves to that function so a Phase 3 SMS provider
 * (Twilio, Orange BJ) can be added without touching the action layer:
 *
 *   const notifier = getDefaultNotifier();          // email today
 *   const sms      = new TwilioSmsNotifier(...);     // tomorrow
 *
 * The shape mirrors what a Phase 3 fan-out implementation would do
 * (`Promise.allSettled([notifier.send(...), sms.send(...)])`).
 */

import { sendReservationEmail } from "@/lib/reservation/email";
import type { Reservation } from "@/lib/reservation/schema";

export type NotificationResult =
  | { ok: true; channel: "email" | "sms"; id: string }
  | { ok: false; channel: "email" | "sms"; error: string };

export interface ReservationNotifier {
  readonly channel: "email" | "sms";
  notify(reservation: Reservation, requestId: string): Promise<NotificationResult>;
}

class ResendReservationNotifier implements ReservationNotifier {
  readonly channel = "email" as const;

  async notify(reservation: Reservation, requestId: string): Promise<NotificationResult> {
    const result = await sendReservationEmail(reservation, requestId);
    if (result.ok) {
      return { ok: true, channel: this.channel, id: result.id };
    }
    return { ok: false, channel: this.channel, error: result.reason };
  }
}

let cached: ReservationNotifier | null = null;

export function getDefaultReservationNotifier(): ReservationNotifier {
  if (!cached) cached = new ResendReservationNotifier();
  return cached;
}
