"use client";

import { useState, FormEvent } from "react";

const EMAIL = "dlcasio98@gmail.com";

export default function Contact() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${from ? ` (${from})` : ""}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="border-t border-hairline">
      <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-[auto,1fr] gap-10">
        <p className="font-mono text-sm text-amber whitespace-nowrap">
          // contact
        </p>
        <div className="max-w-xl">
          <h2 className="font-display font-semibold text-3xl mb-3">
            Let's build something.
          </h2>
          <p className="text-muted mb-8">
            Send a message and it'll open directly in your email client,
            addressed to me — no middleman, no tracking.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="font-mono text-xs text-muted block mb-1.5">
                your name
              </label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-panel border border-hairline rounded px-4 py-2.5 text-text focus:border-accent outline-none transition"
                placeholder="Juan Dela Cruz"
              />
            </div>
            <div>
              <label htmlFor="from" className="font-mono text-xs text-muted block mb-1.5">
                your email
              </label>
              <input
                id="from"
                type="email"
                required
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full bg-panel border border-hairline rounded px-4 py-2.5 text-text focus:border-accent outline-none transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="font-mono text-xs text-muted block mb-1.5">
                message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-panel border border-hairline rounded px-4 py-2.5 text-text focus:border-accent outline-none transition resize-none"
                placeholder="Tell me about the project..."
              />
            </div>
            <button
              type="submit"
              className="px-5 py-3 rounded bg-accent text-ink font-medium hover:brightness-110 transition"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
