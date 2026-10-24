"use client";

import { useState, type FormEvent } from "react";
import { PaperPlaneTilt, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { email as recipient } from "@/lib/data";

type Props = {
  labels: {
    name_label: string;
    name_placeholder: string;
    email_label: string;
    email_placeholder: string;
    message_label: string;
    message_placeholder: string;
    send: string;
    success: string;
    name_required: string;
    email_invalid: string;
    message_required: string;
    subject: string;
  };
};

type Field = "name" | "email" | "message";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full rounded-xl border border-line bg-background px-4 py-3 text-base text-foreground placeholder:text-subtle transition-colors duration-700 ease-fluid hover:border-line-strong focus:border-accent focus:outline-none aria-invalid:border-red-400";

export default function ContactForm({ labels }: Props) {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [opened, setOpened] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Partial<Record<Field, string>> = {};
    if (!name) next.name = labels.name_required;
    if (!EMAIL_RE.test(email)) next.email = labels.email_invalid;
    if (!message) next.message = labels.message_required;
    setErrors(next);

    const firstInvalid = (Object.keys(next) as Field[])[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      setOpened(false);
      return;
    }

    const body = `${message}\n\n${name} <${email}>`;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(labels.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  const fields = [
    { id: "name", type: "text", autoComplete: "name", label: labels.name_label, placeholder: labels.name_placeholder },
    { id: "email", type: "email", autoComplete: "email", label: labels.email_label, placeholder: labels.email_placeholder },
  ] as const;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {fields.map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} className="mb-2 block text-sm font-semibold text-foreground">
            {f.label}
          </label>
          <input
            id={f.id}
            name={f.id}
            type={f.type}
            autoComplete={f.autoComplete}
            placeholder={f.placeholder}
            aria-invalid={!!errors[f.id]}
            aria-describedby={errors[f.id] ? `${f.id}-error` : undefined}
            className={inputClass}
          />
          {errors[f.id] && (
            <p id={`${f.id}-error`} className="mt-2 text-sm text-red-400">{errors[f.id]}</p>
          )}
        </div>
      ))}

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-foreground">
          {labels.message_label}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder={labels.message_placeholder}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p id="message-error" className="mt-2 text-sm text-red-400">{errors.message}</p>}
      </div>

      <button type="submit" className="btn btn-primary w-full">
        <PaperPlaneTilt size={16} />
        {labels.send}
      </button>

      {opened && (
        <p role="status" className="flex items-center gap-2 text-sm text-muted">
          <CheckCircle size={16} className="text-emerald-400" />
          {labels.success}
        </p>
      )}
    </form>
  );
}
