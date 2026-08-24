"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { Button } from "./ui";
import { plans, services, site } from "@/lib/site";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  return (
    <Suspense>
      <QuoteFormFields compact={compact} />
    </Suspense>
  );
}

function QuoteFormFields({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const searchParams = useSearchParams();
  const selectedPlan = searchParams.get("plan") ?? "";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      _subject: `Faza Service quote request from ${String(data.get("name") ?? "")}`,
      _template: "table",
      _captcha: "false",
      _replyto: String(data.get("email") ?? ""),
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      service: String(data.get("service") ?? ""),
      plan: String(data.get("plan") ?? "") || "Custom quote",
      message: String(data.get("message") ?? ""),
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${site.quoteEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { success?: string | boolean; message?: string };
      const ok = result.success === true || result.success === "true";
      if (!ok) {
        throw new Error(result.message || "Could not send your request.");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your request.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-[24px] border border-line bg-white p-10 text-center">
        <h3 className="mb-3 text-2xl font-bold">Request sent</h3>
        <p>
          If this is the first quote from this site, check{" "}
          <strong>{site.quoteEmail}</strong> (and spam) for a FormSubmit
          confirmation email and click the link once. After that, every quote
          lands in your inbox.
        </p>
      </div>
    );
  }

  return (
    <form
      className={`rounded-[24px] border border-line bg-white ${compact ? "p-6 md:p-8" : "p-8 md:p-12"}`}
      onSubmit={onSubmit}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
        <label className="block">
          <span className="mb-2 block text-[15px] font-bold text-ink">Service</span>
          <select
            name="service"
            className="h-[62px] w-full rounded-xl border border-line bg-paper px-5 text-ink outline-none transition focus:border-blue"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="mb-2 block text-[15px] font-bold text-ink">Package</span>
          <select
            name="plan"
            className="h-[62px] w-full rounded-xl border border-line bg-paper px-5 text-ink outline-none transition focus:border-blue"
            defaultValue={plans.some((plan) => plan.name === selectedPlan) ? selectedPlan : ""}
          >
            <option value="">Custom quote</option>
            {plans.map((plan) => (
              <option key={plan.name} value={plan.name}>
                {plan.name} — ${plan.price} {plan.unit}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-5 block">
        <span className="mb-2 block text-[15px] font-bold text-ink">Project details</span>
        <textarea
          name="message"
          rows={5}
          required
          className="w-full rounded-xl border border-line bg-paper px-5 py-4 text-ink outline-none transition focus:border-blue"
          placeholder="Tell us what needs to be done"
        />
      </label>
      {error ? <p className="mt-4 text-[15px] font-medium text-red-600">{error}</p> : null}
      <div className="mt-7">
        <Button type="submit" arrow disabled={sending}>
          {sending ? "Sending..." : "Get a quote"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[15px] font-bold text-ink">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="h-[62px] w-full rounded-xl border border-line bg-paper px-5 text-ink outline-none transition focus:border-blue"
      />
    </label>
  );
}
