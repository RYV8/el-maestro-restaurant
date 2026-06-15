import { z } from "zod";

/**
 * Reservation form payload contract.
 *
 * The same schema is consumed on the client (react-hook-form resolver) and on
 * the server (Server Action). The server MUST always re-validate to avoid
 * trusting the client.
 *
 * Anti-abuse fields:
 * - `honeypot`   : a CSS-hidden field that must remain empty. Bots tend to
 *                  fill every input. If non-empty, the server drops the
 *                  submission silently.
 * - `formStartedAt` : timestamp captured on mount. The server rejects any
 *                  submission completed in less than 1500ms.
 */

const STRING_CONTROL_RE = /[\u0000-\u001f\u007f]/;

const trimmed = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Trop long (max ${max} caracteres).`)
    .refine((v) => !STRING_CONTROL_RE.test(v), "Caracteres de controle interdits.");

export const ReservationSchema = z.object({
  nom: trimmed(80)
    .min(2, "Nom trop court (min 2 caracteres).")
    .regex(/^[\p{L}\s'-]+$/u, "Caracteres autorises : lettres, espaces, ' et -."),
  telephone: trimmed(20)
    .min(7, "Numero de telephone trop court.")
    .regex(/^\+?[0-9\s.-]{7,20}$/, "Format de numero invalide."),
  email: z
    .union([z.literal(""), z.email("Adresse e-mail invalide.").max(254, "E-mail trop long.")])
    .optional(),
  date: trimmed(10).regex(/^\d{4}-\d{2}-\d{2}$/, "Format de date attendu : AAAA-MM-JJ."),
  heure: trimmed(5).regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Format d'heure attendu : HH:MM."),
  couverts: z.coerce
    .number({ message: "Nombre de couverts requis." })
    .int("Nombre entier requis.")
    .min(1, "Au moins 1 couvert.")
    .max(20, "Au-dela de 20 couverts, contactez-nous directement."),
  message: trimmed(500).optional(),
  consentement: z.literal(true, { message: "Consentement requis." }),
  honeypot: z.string().max(0, "Honeypot must remain empty."),
  formStartedAt: z.coerce.number().int().nonnegative(),
});

export type Reservation = z.infer<typeof ReservationSchema>;

export const TIME_TRAP_MIN_MS = 1500;
