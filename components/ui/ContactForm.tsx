"use client";

import { type CSSProperties, useState, type FormEvent } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

type Props = {
  labels: {
    name_label: string;
    name_placeholder: string;
    email_label: string;
    email_placeholder: string;
    message_label: string;
    message_placeholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
};

const inputStyle: CSSProperties = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: 10,
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "rgba(255,255,255,0.85)",
  fontSize: 14,
  outline: "none",
  transition: "border-color 0.2s",
};

export default function ContactForm({ labels }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 4000);
    }, 1500);
  }

  const labelStyle: CSSProperties = {
    display: "block",
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    color: "rgba(255,255,255,0.3)",
    marginBottom: 8,
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" style={labelStyle}>{labels.name_label}</label>
        <input
          id="name"
          type="text"
          required
          placeholder={labels.name_placeholder}
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
        />
      </div>

      <div>
        <label htmlFor="email" style={labelStyle}>{labels.email_label}</label>
        <input
          id="email"
          type="email"
          required
          placeholder={labels.email_placeholder}
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
        />
      </div>

      <div>
        <label htmlFor="message" style={labelStyle}>{labels.message_label}</label>
        <textarea
          id="message"
          required
          rows={5}
          placeholder={labels.message_placeholder}
          style={{ ...inputStyle, resize: "none" }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full flex cursor-pointer items-center justify-center gap-2 text-sm font-bold uppercase transition-all duration-200 active:scale-[0.98] disabled:opacity-50"
        style={{
          padding: "14px 24px",
          borderRadius: 10,
          letterSpacing: "0.12em",
          background: "#3b82f6",
          color: "#fff",
          border: "none",
          boxShadow: "0 8px 24px rgba(59,130,246,0.2)",
        }}
        onMouseEnter={(e) => {
          if (status === "sending") return;
          (e.currentTarget as HTMLElement).style.background = "#2563eb";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.background = "#3b82f6";
        }}
      >
        {status === "sending" ? ( labels.sending ) : ( <><Send size={15} /> {labels.send} </>) }
      </button>

      {status === "success" && (
        <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(74,222,128,0.85)" }}>
          <CheckCircle size={15} />
          {labels.success}
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(248,113,113,0.85)" }}>
          <AlertCircle size={15} />
          {labels.error}
        </div>
      )}
    </form>
  );
}