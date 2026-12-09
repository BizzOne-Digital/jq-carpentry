"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, Send, Phone } from "lucide-react";
import { quoteSchema, type QuoteInput, type QuoteData } from "@/lib/validation";
import { serviceOptions, budgetOptions, timelineOptions } from "@/config/services";
import { business, links } from "@/config/business";
import { buttonClass } from "@/components/ui/Button";

type Status = { type: "idle" } | { type: "success" } | { type: "error"; message: string };

const input =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-[15px] text-heading placeholder:text-body/50 transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 aria-[invalid=true]:border-red-500";

function Err({ name, msg }: { name: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={`q-${name}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
      <AlertCircle className="size-4 shrink-0" aria-hidden /> {msg}
    </p>
  );
}

function Label({ name, children, required }: { name: string; children: string; required?: boolean }) {
  return (
    <label htmlFor={`q-${name}`} className="mb-1.5 block text-sm font-semibold text-heading">
      {children} {required ? <span className="text-gold-dark" aria-hidden>*</span> : <span className="font-normal text-body/70">(optional)</span>}
    </label>
  );
}

export function QuoteForm() {
  const params = useSearchParams();
  const preset = params.get("service");
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput, unknown, QuoteData>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", phone: "", cityOrZip: "", service: "", budget: "", timeline: "", message: "", consent: false as unknown as true, company: "" },
  });

  useEffect(() => {
    if (preset && serviceOptions.some((o) => o.value === preset)) setValue("service", preset);
  }, [preset, setValue]);

  useEffect(() => {
    if (status.type !== "idle") statusRef.current?.focus();
  }, [status]);

  const onSubmit = async (data: QuoteData) => {
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (res.ok && json.ok) {
        setStatus({ type: "success" });
        reset();
        return;
      }
      if (json.fieldErrors) {
        for (const [k, msg] of Object.entries(json.fieldErrors)) setError(k as keyof QuoteInput, { message: msg });
      }
      setStatus({ type: "error", message: json.error || "Something went wrong. Please try again or call us." });
    } catch {
      setStatus({ type: "error", message: "We could not reach the server. Please check your connection or call us." });
    }
  };

  if (status.type === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-center rounded-lg border border-gold/40 bg-white p-10 text-center outline-none">
        <span className="grid size-16 place-items-center rounded-full bg-gold/10 text-gold">
          <CheckCircle2 className="size-9" strokeWidth={1.5} aria-hidden />
        </span>
        <h3 className="mt-5 text-2xl font-bold">Request Received</h3>
        <p className="mt-3 max-w-md leading-relaxed">
          Thank you for reaching out to JQ Carpentry LLC. Your quote request has been received, and we look forward to discussing your project.
        </p>
        <p className="mt-4 text-sm">Need to talk sooner? Call <a href={links.tel} className="font-semibold text-gold-dark underline">{business.phoneDisplay}</a>.</p>
        <button type="button" onClick={() => setStatus({ type: "idle" })} className={buttonClass("outline-gold", "mt-7 !min-h-11")}>
          Submit Another Request
        </button>
      </div>
    );
  }

  const err = (name: keyof QuoteInput) => errors[name]?.message as string | undefined;
  const field = (name: keyof QuoteInput) => ({
    id: `q-${name}`,
    "aria-invalid": err(name) ? true : undefined,
    "aria-describedby": err(name) ? `q-${name}-err` : undefined,
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-lg border border-line bg-white p-6 shadow-xl shadow-navy/5 md:p-9" aria-describedby="form-note">
      <h2 className="text-2xl font-extrabold md:text-[28px]">Request a Quote</h2>
      <p id="form-note" className="mt-2 text-[15px]">Fields marked <span className="text-gold-dark">*</span> are required. It only takes a minute.</p>

      {status.type === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-5 flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700 outline-none">
          <AlertCircle className="size-5 shrink-0" aria-hidden />
          <p>{status.message} <a href={links.tel} className="font-semibold underline">Call {business.phoneDisplay}</a></p>
        </div>
      )}

      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="q-company">Company</label>
        <input id="q-company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label name="fullName" required>Full Name</Label>
          <input {...field("fullName")} {...register("fullName")} autoComplete="name" className={input} placeholder="Your full name" aria-required />
          <Err name="fullName" msg={err("fullName")} />
        </div>
        <div>
          <Label name="email" required>Email Address</Label>
          <input {...field("email")} {...register("email")} type="email" autoComplete="email" inputMode="email" className={input} placeholder="you@example.com" aria-required />
          <Err name="email" msg={err("email")} />
        </div>
        <div>
          <Label name="phone" required>Phone Number</Label>
          <input {...field("phone")} {...register("phone")} type="tel" autoComplete="tel" inputMode="tel" className={input} placeholder="(555) 555-5555" aria-required />
          <Err name="phone" msg={err("phone")} />
        </div>
        <div>
          <Label name="cityOrZip">City or ZIP Code</Label>
          <input {...field("cityOrZip")} {...register("cityOrZip")} autoComplete="postal-code" className={input} placeholder="e.g. 27601" />
          <Err name="cityOrZip" msg={err("cityOrZip")} />
        </div>
        <div>
          <Label name="service" required>Service Required</Label>
          <select {...field("service")} {...register("service")} className={input} aria-required>
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <Err name="service" msg={err("service")} />
        </div>
        <div>
          <Label name="budget">Estimated Project Budget</Label>
          <select {...field("budget")} {...register("budget")} className={input}>
            <option value="">Select a range</option>
            {budgetOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <Label name="timeline">Preferred Project Timeline</Label>
          <select {...field("timeline")} {...register("timeline")} className={input}>
            <option value="">Select a timeline</option>
            {timelineOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label name="message" required>Project Details</Label>
          <textarea {...field("message")} {...register("message")} rows={5} className={`${input} resize-y`} placeholder="Tell us about your space, what you would like done, and any materials or ideas you have in mind." aria-required />
          <Err name="message" msg={err("message")} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-consent" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <input {...field("consent")} {...register("consent")} type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[#B58A3C]" aria-required />
            <span>I agree that {business.name} may contact me by phone, email or WhatsApp to respond to this inquiry. <span className="text-gold-dark" aria-hidden>*</span></span>
          </label>
          <Err name="consent" msg={err("consent")} />
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className={buttonClass("gold", "mt-7 w-full disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0")}>
        {isSubmitting ? <><Loader2 className="size-5 animate-spin" aria-hidden /> Sending…</> : <><Send className="size-4" aria-hidden /> Request My Quote</>}
      </button>
      <p className="mt-4 flex items-center justify-center gap-2 text-sm">
        <Phone className="size-4 text-gold" aria-hidden /> Prefer to talk? <a href={links.tel} className="font-semibold text-gold-dark hover:underline">{business.phoneDisplay}</a>
      </p>
    </form>
  );
}
