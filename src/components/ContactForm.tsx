"use client";

import { useState } from "react";
import { site } from "@/data/site";

const topics = ["Full-time role", "Product design", "UX research", "Design system", "Dashboard / SaaS", "AI prototype"];

/**
 * No backend needed: the form opens the visitor's email app with a pre-filled message.
 * To collect submissions instead, point `action` at Formspree, Basin, or a Next.js route handler.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const topic = String(data.get("topic") ?? "");
    const body = [
      String(data.get("message") ?? ""),
      "",
      `— ${name}`,
      data.get("email") ? `Email: ${data.get("email")}` : "",
      data.get("phone") ? `Phone: ${data.get("phone")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const subject = `${topic || "Hello"} — from ${name || "your portfolio"}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = "w-full border-0 border-b border-line bg-transparent py-2 outline-none placeholder:text-neutral-400 focus:border-b-2";
  const label = "mt-1 block text-xs uppercase";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div>
        <p className="text-sm uppercase">Want to work together?</p>
        <p className="mt-2 max-w-md text-xs uppercase leading-relaxed">
          You’re in the right place. Send a quick message about a role, a project, or a collaboration idea — or just say
          hello. I’ll get back to you as soon as I can.
        </p>
      </div>
      <label>
        <input name="name" required placeholder="Jane Smith" className={field} autoComplete="name" />
        <span className={label}>Name</span>
      </label>
      <div className="grid gap-6 sm:grid-cols-2">
        <label>
          <input name="phone" type="tel" placeholder="+20 100 000 0000" className={field} autoComplete="tel" />
          <span className={label}>Phone</span>
        </label>
        <label>
          <input name="email" type="email" required placeholder="example@mail.com" className={field} autoComplete="email" />
          <span className={label}>Email</span>
        </label>
      </div>
      <label>
        <select name="topic" defaultValue="" className={field}>
          <option value="" disabled>
            Select…
          </option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <span className={label}>What’s it about</span>
      </label>
      <label>
        <textarea name="message" required rows={4} placeholder="Say hello" className={`${field} resize-y`} />
        <span className={label}>Message</span>
      </label>
      <button type="submit" className="btn justify-center">
        Submit
      </button>
      <p role="status" className="text-xs uppercase">
        {sent ? "Your email app should open with the message ready to send." : ""}
      </p>
    </form>
  );
}
