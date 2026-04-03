"use client";

import type { FormEvent } from "react";

const DESCRIPTION =
  "Feel free to reach out for collaborations, projects, or any opportunities. I am always open to learning and working with others.";

export function ContactForm() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `Portfolio contact${name ? ` from ${name}` : ""}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:clark.valle@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className="min-h-[320px] bg-[#D0D0D0] p-6 dark:bg-[#2d2d2d]">
      <p className="mb-6 text-base leading-relaxed text-[#1a1a1a] dark:text-[#EAE7DC] md:text-lg">
        {DESCRIPTION}
      </p>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm text-[#1a1a1a] dark:text-[#EAE7DC]">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="border border-solid border-[#999999] bg-[#F5F0E6] px-3 py-2 text-base text-[#1a1a1a] dark:border-[#555555] dark:bg-[#252525] dark:text-[#EAE7DC]"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm text-[#1a1a1a] dark:text-[#EAE7DC]">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="border border-solid border-[#999999] bg-[#F5F0E6] px-3 py-2 text-base text-[#1a1a1a] dark:border-[#555555] dark:bg-[#252525] dark:text-[#EAE7DC]"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="message" className="text-sm text-[#1a1a1a] dark:text-[#EAE7DC]">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className="resize-none border border-solid border-[#999999] bg-[#F5F0E6] px-3 py-2 text-base text-[#1a1a1a] dark:border-[#555555] dark:bg-[#252525] dark:text-[#EAE7DC]"
          />
        </div>
        <button
          type="submit"
          className="mt-2 w-fit border border-solid border-[#999999] bg-[#8B5E3C] px-6 py-2.5 text-base font-medium text-[#F5F0E6] dark:border-[#555555] dark:bg-[#6b4a32]"
        >
          Send message
        </button>
      </form>
    </div>
  );
}
