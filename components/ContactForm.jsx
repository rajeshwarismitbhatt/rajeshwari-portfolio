"use client";

import { useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { site } from "@/lib/content";

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const initialValues = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.trim().length < 3) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }

  return errors;
}

const fieldBase =
  "w-full rounded-xl border bg-white/[0.03] px-3.5 py-3 text-[13px] text-slate-100 outline-none transition-colors duration-200 placeholder:text-slate-600 focus:bg-white/[0.05] focus:ring-2";

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef(null);
  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (status === "success" || status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleBlur = (event) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });

    if (!isValid) {
      const firstInvalid = Object.keys(errors)[0];
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setErrorMessage("");

    if (!endpoint) {
      const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
      const subject = `Portfolio enquiry — ${values.subject.trim()}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setValues(initialValues);
      setTouched({});
    } catch {
      setStatus("error");
      setErrorMessage(
        "Your message could not be sent right now. Please email me directly — the address is on this page."
      );
    }
  };

  const errorFor = (name) =>
    touched[name] && errors[name] ? errors[name] : null;

  const inputClass = (name) =>
    `${fieldBase} ${
      touched[name] && errors[name]
        ? "border-rose-400/40 focus:border-rose-400/60 focus:ring-rose-400/10"
        : "border-white/[0.08] focus:border-aqua/40 focus:ring-aqua/10"
    }`;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="relative"
      aria-describedby="contact-form-note"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-slate-500"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={updateValue}
            onBlur={handleBlur}
            placeholder="Your name"
            required
            maxLength={80}
            aria-invalid={Boolean(errorFor("name"))}
            aria-describedby={errorFor("name") ? "contact-name-error" : undefined}
            className={inputClass("name")}
          />
          {errorFor("name") ? (
            <p
              id="contact-name-error"
              className="mt-1.5 flex items-start gap-1.5 text-[10.5px] leading-4 text-rose-300"
            >
              <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              {errorFor("name")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-slate-500"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={updateValue}
            onBlur={handleBlur}
            placeholder="you@company.com"
            required
            maxLength={120}
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby={errorFor("email") ? "contact-email-error" : undefined}
            className={inputClass("email")}
          />
          {errorFor("email") ? (
            <p
              id="contact-email-error"
              className="mt-1.5 flex items-start gap-1.5 text-[10.5px] leading-4 text-rose-300"
            >
              <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              {errorFor("email")}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-subject"
          className="mb-2 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-slate-500"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={updateValue}
          onBlur={handleBlur}
          placeholder="What would you like to talk about?"
          required
          maxLength={120}
          aria-invalid={Boolean(errorFor("subject"))}
          aria-describedby={errorFor("subject") ? "contact-subject-error" : undefined}
          className={inputClass("subject")}
        />
        {errorFor("subject") ? (
          <p
            id="contact-subject-error"
            className="mt-1.5 flex items-start gap-1.5 text-[10.5px] leading-4 text-rose-300"
          >
            <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
            {errorFor("subject")}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-2 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-slate-500"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={updateValue}
          onBlur={handleBlur}
          placeholder="Tell me a little about the opportunity or the data challenge…"
          required
          maxLength={1500}
          aria-invalid={Boolean(errorFor("message"))}
          aria-describedby={errorFor("message") ? "contact-message-error" : undefined}
          className={`${inputClass("message")} resize-y min-h-[7.5rem]`}
        />
        <div className="mt-1.5 flex items-start justify-between gap-3">
          {errorFor("message") ? (
            <p
              id="contact-message-error"
              className="flex items-start gap-1.5 text-[10.5px] leading-4 text-rose-300"
            >
              <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              {errorFor("message")}
            </p>
          ) : (
            <span />
          )}
          <span className="shrink-0 font-mono text-[8px] text-slate-600">
            {values.message.length}/1500
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-shine group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-gradient-to-r from-aurora via-iris to-cobalt px-5 py-3.5 text-[13px] font-semibold text-white shadow-[0_16px_44px_-18px_rgba(139,92,246,0.85)] transition-all duration-300 hover:shadow-[0_20px_55px_-16px_rgba(34,211,238,0.4)] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        )}
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>

      <p
        id="contact-form-note"
        className="mt-3 text-center font-mono text-[7.5px] uppercase leading-4 tracking-[0.1em] text-slate-600"
      >
        {endpoint
          ? "Submissions are sent to the configured endpoint."
          : "Opens your email app with the message pre-filled · No server storage"}
      </p>

      <div aria-live="polite" role="status">
        {status === "mailto" ? (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-3.5 text-[11.5px] leading-5 text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Your email app should be opening with the message ready to send.
              If it doesn't, email{" "}
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-emerald-300/40 underline-offset-2 hover:text-white"
              >
                {site.email}
              </a>{" "}
              directly.
            </span>
          </p>
        ) : null}

        {status === "success" ? (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-3.5 text-[11.5px] leading-5 text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Thank you — your message has been sent. I'll get back to you soon.
          </p>
        ) : null}

        {status === "error" ? (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-rose-400/20 bg-rose-400/[0.06] p-3.5 text-[11.5px] leading-5 text-rose-200">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {errorMessage}{" "}
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-rose-300/40 underline-offset-2 hover:text-white"
              >
                {site.email}
              </a>
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
