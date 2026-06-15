"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useForm, type Resolver, type SubmitHandler } from "react-hook-form";

import { submitReservation } from "@/app/(marketing)/reserver/formulaire/actions";
import { TurnstileWidget } from "@/components/reservation/TurnstileWidget";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { ReservationSchema, type Reservation } from "@/lib/reservation/schema";
import { RESERVATION_TEMPLATE_HREF } from "@/lib/whatsapp";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; requestId: string }
  | { kind: "error"; message: string };

const COUVERTS_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20];

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type ReservationFormValues = Omit<Reservation, "formStartedAt" | "consentement" | "honeypot"> & {
  consentement: boolean;
  honeypot: string;
};

const DEFAULT_VALUES: ReservationFormValues = {
  nom: "",
  telephone: "",
  email: "",
  date: "",
  heure: "",
  couverts: 2,
  message: "",
  consentement: false,
  honeypot: "",
};

export function ReservationForm() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });
  const [turnstileToken, setTurnstileToken] = useState("");
  const [isPending, startTransition] = useTransition();
  const formStartedAtRef = useRef<number>(Date.now());

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReservationFormValues>({
    // Zod v4 narrows `consentement` to the literal `true`, but the form must
    // start with `false` (unchecked checkbox). We cast through `unknown` to
    // tell react-hook-form to trust the resolver - the schema still enforces
    // the literal at submit time.
    resolver: zodResolver(
      ReservationSchema.omit({ formStartedAt: true }),
    ) as unknown as Resolver<ReservationFormValues>,
    defaultValues: DEFAULT_VALUES,
    mode: "onBlur",
  });

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const onSubmit: SubmitHandler<ReservationFormValues> = (values) => {
    setStatus({ kind: "submitting" });

    const formData = new FormData();
    formData.set("nom", values.nom);
    formData.set("telephone", values.telephone);
    formData.set("email", values.email ?? "");
    formData.set("date", values.date);
    formData.set("heure", values.heure);
    formData.set("couverts", String(values.couverts));
    formData.set("message", values.message ?? "");
    formData.set("consentement", values.consentement ? "on" : "");
    formData.set("honeypot", values.honeypot);
    formData.set("formStartedAt", String(formStartedAtRef.current));
    if (turnstileToken) {
      formData.set("cf-turnstile-response", turnstileToken);
    }

    startTransition(async () => {
      const result = await submitReservation(null, formData);
      if (result.ok) {
        setStatus({ kind: "success", requestId: result.requestId });
        reset(DEFAULT_VALUES);
        setTurnstileToken("");
      } else {
        setStatus({ kind: "error", message: result.error });
      }
    });
  };

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  if (status.kind === "success") {
    return (
      <div className="rounded-lg border border-[var(--color-subtle)] bg-[var(--color-surface)] p-6 shadow-sm">
        <h2 className="font-display text-2xl font-bold">Demande envoyee !</h2>
        <p className="mt-3 text-base text-[var(--color-muted-stronger)]">
          Nous revenons vers vous sous 24 heures. Vous pouvez aussi nous contacter immediatement sur
          WhatsApp pour confirmer.
        </p>
        <p className="mt-4 text-xs text-[var(--color-muted-stronger)]">
          Identifiant de demande : <code>{status.requestId.slice(0, 8)}</code>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={RESERVATION_TEMPLATE_HREF}
            className={buttonVariants({ variant: "secondary", size: "md" })}
            target="_blank"
            rel="noopener noreferrer"
          >
            Confirmer sur WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus({ kind: "idle" });
              formStartedAtRef.current = Date.now();
            }}
            className={buttonVariants({ variant: "outline", size: "md" })}
          >
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-lg border border-[var(--color-subtle)] bg-[var(--color-surface)] p-6 shadow-sm md:p-8"
    >
      {/* Honeypot: hidden from real users but visible to dumb bots. */}
      <div aria-hidden="true" className="absolute top-auto left-[-9999px] h-0 w-0 overflow-hidden">
        <Label htmlFor="hp-website">Ne pas remplir</Label>
        <input
          id="hp-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nom complet *" htmlFor="nom" error={errors.nom?.message}>
          <Input id="nom" autoComplete="name" {...register("nom")} required />
        </Field>
        <Field label="Telephone *" htmlFor="telephone" error={errors.telephone?.message}>
          <Input
            id="telephone"
            type="tel"
            autoComplete="tel"
            placeholder="+229 ..."
            {...register("telephone")}
            required
          />
        </Field>
      </div>

      <Field label="E-mail (facultatif)" htmlFor="email" error={errors.email?.message}>
        <Input id="email" type="email" autoComplete="email" {...register("email")} />
      </Field>

      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Date *" htmlFor="date" error={errors.date?.message}>
          <Input id="date" type="date" min={today} {...register("date")} required />
        </Field>
        <Field label="Heure *" htmlFor="heure" error={errors.heure?.message}>
          <Input id="heure" type="time" min="08:00" max="21:00" {...register("heure")} required />
        </Field>
        <Field label="Couverts *" htmlFor="couverts" error={errors.couverts?.message}>
          <Select id="couverts" {...register("couverts", { valueAsNumber: true })} required>
            {COUVERTS_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Message (facultatif)" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={3}
          maxLength={500}
          placeholder="Allergies, occasion speciale, demande particuliere..."
          className="flex w-full rounded-md border border-[var(--color-subtle)] bg-[var(--color-surface)] px-4 py-3 text-base text-[var(--color-primary)] placeholder:text-[var(--color-muted)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-canvas)] focus-visible:outline-none"
          {...register("message")}
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-[var(--color-primary)]">
        <input
          type="checkbox"
          {...register("consentement")}
          className="mt-1 h-4 w-4 cursor-pointer rounded border-[var(--color-subtle)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
        />
        <span>
          J&rsquo;accepte que mes donnees soient utilisees uniquement pour traiter cette demande.
          Plus d&rsquo;informations dans la{" "}
          <Link href="/confidentialite" className="underline">
            politique de confidentialite
          </Link>
          .
        </span>
      </label>
      {errors.consentement ? (
        <p className="text-sm text-[var(--color-accent)]">{errors.consentement.message}</p>
      ) : null}

      <TurnstileWidget siteKey={TURNSTILE_SITE_KEY} onToken={setTurnstileToken} />

      {status.kind === "error" ? (
        <p
          role="alert"
          className="rounded-md border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-4 py-3 text-sm text-[var(--color-accent)]"
        >
          {status.message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className={buttonVariants({ variant: "primary", size: "lg" })}
        >
          {isPending ? "Envoi..." : "Envoyer la demande"}
        </button>
        <a
          href={RESERVATION_TEMPLATE_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Ou contacter WhatsApp
        </a>
      </div>

      <p className="text-xs text-[var(--color-muted-stronger)]">
        En cas d&rsquo;echec, vous pouvez toujours nous joindre sur WhatsApp.
      </p>
    </form>
  );
}

type FieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ label, htmlFor, error, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? <p className="text-xs text-[var(--color-accent)]">{error}</p> : null}
    </div>
  );
}
