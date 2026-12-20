"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CONTACT, INTERESTS } from "@/data/content";
import { vehicles } from "@/data/vehicles";
import type { EnquiryInterest } from "@/lib/types";

type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "date" | "city", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EnquiryForm() {
  const params = useSearchParams();
  const [interest, setInterest] = useState<EnquiryInterest>("general");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState(vehicles[0].slug);
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "checked">("idle");

  useEffect(() => {
    const requested = params.get("interest");
    if (requested === "test-drive" || requested === "dealer" || requested === "general") {
      setInterest(requested);
    }
  }, [params]);

  const validate = () => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Enter a name.";
    if (!EMAIL.test(email.trim())) next.email = "Enter an email address.";
    if (phone.trim() && phone.replace(/\D/g, "").length < 7) next.phone = "Enter a longer phone number or leave it blank.";
    if (message.trim().length < 12) next.message = "Add a note of at least 12 characters.";
    if (interest === "test-drive" && !date) next.date = "Choose a preferred date for the fictional request.";
    if (interest === "dealer" && city.trim().length < 2) next.city = "Enter a city for the dealer enquiry.";
    return next;
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    setStatus(Object.keys(next).length === 0 ? "checked" : "idle");
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
      <aside>
        <p className="kicker">Studio</p>
        <p className="mt-4 text-sm leading-relaxed text-silver">
          {CONTACT.studio}
          <br />
          {CONTACT.district}
        </p>
        <p className="mt-4 text-sm text-silver">{CONTACT.email}</p>
        <p className="text-sm text-silver">{CONTACT.phone}</p>
        <p className="mt-6 text-sm leading-relaxed text-mist">
          These contact details belong to a fictional brand. The form does not transmit anything.
        </p>
      </aside>
      <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-white/10 bg-graphite p-6 md:p-8">
        <fieldset>
          <legend className="kicker">Enquiry type</legend>
          <div className="mt-3 grid gap-2">
            {INTERESTS.map((item) => (
              <label key={item.id} className={`rounded-2xl border px-4 py-3 ${interest === item.id ? "border-electric" : "border-white/10"}`}>
                <input
                  type="radio"
                  name="interest"
                  value={item.id}
                  checked={interest === item.id}
                  onChange={() => {
                    setInterest(item.id);
                    setStatus("idle");
                  }}
                  className="mr-3"
                />
                <span className="text-sm text-paper">{item.label}</span>
                <span className="mt-1 block pl-6 text-xs text-mist">{item.detail}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Field label="Name" error={errors.name}>
            <input value={name} onChange={(event) => setName(event.target.value)} className={inputClass} autoComplete="name" />
          </Field>
          <Field label="Email" error={errors.email}>
            <input value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} autoComplete="email" inputMode="email" />
          </Field>
          <Field label="Phone, optional" error={errors.phone}>
            <input value={phone} onChange={(event) => setPhone(event.target.value)} className={inputClass} autoComplete="tel" />
          </Field>
          <Field label="Vehicle">
            <select value={vehicle} onChange={(event) => setVehicle(event.target.value)} className={inputClass}>
              {vehicles.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
          {interest === "test-drive" ? (
            <Field label="Preferred date" error={errors.date}>
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className={inputClass} />
            </Field>
          ) : null}
          {interest === "dealer" ? (
            <Field label="City" error={errors.city}>
              <input value={city} onChange={(event) => setCity(event.target.value)} className={inputClass} />
            </Field>
          ) : null}
        </div>
        <div className="mt-4">
          <Field label="Message" error={errors.message}>
            <textarea value={message} onChange={(event) => setMessage(event.target.value)} className={`${inputClass} min-h-32`} />
          </Field>
        </div>
        <button type="submit" className="mt-6 rounded-full bg-paper px-5 py-3 text-sm text-ink">
          Check enquiry
        </button>
        {status === "checked" ? (
          <div role="status" className="mt-5 rounded-2xl border border-electric/40 bg-electric/10 p-4">
            <p className="text-paper">Enquiry checked. Nothing was sent.</p>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              APEX MOTORS is a fictional portfolio brand. There is no booking or dealer service connected, so this form does not submit your details anywhere.
            </p>
          </div>
        ) : null}
      </form>
    </div>
  );
}

const inputClass = "mt-2 w-full rounded-2xl border border-white/10 bg-ink px-3 py-3 text-sm text-silver outline-none";

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block text-sm text-mist">
      {label}
      {children}
      {error ? <span className="mt-1 block text-xs text-ice">{error}</span> : null}
    </label>
  );
}
