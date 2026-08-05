"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { ButtonEl } from "@/components/ui/Button";

const SUBJECTS = [
  "Individuelle Softwareentwicklung",
  "Cloud Solutions",
  "Cyber Security",
  "KI & Automatisierung",
  "IT Consulting",
  "Sonstiges",
];

const inputClass =
  "w-full rounded-md border border-border-soft bg-white/[0.03] px-4 py-3 text-paper placeholder:text-paper-muted/60 transition-colors focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject: SUBJECTS[0] },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-md border border-success/40 bg-success/10 p-6 text-paper"
      >
        <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-success" />
        <div>
          <p className="font-heading font-semibold">Nachricht empfangen.</p>
          <p className="mt-1 text-sm text-paper-muted">
            Vielen Dank für Ihre Anfrage. Wir melden uns in der Regel innerhalb weniger
            Werktage bei Ihnen zurück.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-paper">
            Name <span className="text-primary">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-sm text-red-400">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-paper">
            Unternehmen
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            className={inputClass}
            {...register("company")}
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-paper">
            E-Mail <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-sm text-red-400">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-paper">
            Telefon
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            {...register("phone")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-paper">
          Anliegen <span className="text-primary">*</span>
        </label>
        <select id="subject" className={cn(inputClass, "appearance-none")} {...register("subject")}>
          {SUBJECTS.map((subject) => (
            <option key={subject} value={subject} className="bg-bg-base">
              {subject}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-paper">
          Nachricht <span className="text-primary">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClass}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-red-400">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot – bleibt für Menschen unsichtbar */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Website</label>
        <input id="company_website" type="text" tabIndex={-1} autoComplete="off" {...register("company_website")} />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="privacy"
          type="checkbox"
          aria-invalid={!!errors.privacy}
          aria-describedby={errors.privacy ? "privacy-error" : undefined}
          className="mt-1 size-4 rounded border-border-strong bg-white/5 text-primary focus-visible:ring-2 focus-visible:ring-primary"
          {...register("privacy")}
        />
        <label htmlFor="privacy" className="text-sm text-paper-muted">
          Ich habe die{" "}
          <a href="/datenschutz" className="text-accent underline underline-offset-2">
            Datenschutzerklärung
          </a>{" "}
          gelesen und bin mit der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage
          einverstanden. <span className="text-primary">*</span>
        </label>
      </div>
      {errors.privacy ? (
        <p id="privacy-error" className="text-sm text-red-400">
          {errors.privacy.message}
        </p>
      ) : null}

      {status === "error" ? (
        <div className="flex items-start gap-3 rounded-md border border-red-500/40 bg-red-500/10 p-4 text-sm text-paper">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-red-400" />
          Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder
          schreiben Sie uns direkt per E-Mail.
        </div>
      ) : null}

      <ButtonEl type="submit" disabled={isSubmitting} size="lg" className="w-full sm:w-auto">
        {isSubmitting ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
        {isSubmitting ? "Wird gesendet…" : "Nachricht senden"}
      </ButtonEl>
    </form>
  );
}
