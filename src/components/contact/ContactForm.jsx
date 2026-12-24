"use client";
import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import AppLink from "@/src/components/ui/AppLink";

export default function ContactForm({ email }) {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("idle"); // idle | sending | sent

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        setStatus("sending");

        // Opens the user's email client pre-filled as a working default.
        // Swap this out for a POST request to /api/contact or Formspree/Resend when ready.
        const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
        const body = encodeURIComponent(
            `${form.message}\n\n—\nFrom: ${form.name}\nEmail: ${form.email}`
        );
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

        setStatus("sent");
    }

    return (
        <div className="contact-form-card">
            <h2 className="contact-form-title">
                Send a message <span>— I reply fast.</span>
            </h2>

            <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-form-row">
                    <input
                        type="text"
                        name="name"
                        placeholder="Your name"
                        aria-label="Your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="contact-input"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email address"
                        aria-label="Email address"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="contact-input"
                    />
                </div>

                <textarea
                    name="message"
                    placeholder="Tell me about your project"
                    aria-label="Tell me about your project"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                    className="contact-input contact-textarea"
                />

                <button
                    type="submit"
                    disabled={status === "sending"}
                    className="contact-submit"
                >
                    {status === "sent" ? "Message ready in your email app" : "Send message"}
                    <Send size={15} aria-hidden="true" />
                </button>
            </form>

            <p className="contact-form-fallback">
                Prefer email? Write to{" "}
                <AppLink href={`mailto:${email}`}>
                    {email}
                    <ArrowUpRight size={13} aria-hidden="true" />
                </AppLink>
            </p>
        </div>
    );
}