"use client";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { deletePhotos, photoPaths, saveSettings } from "@/lib/admin-data";
import type { Settings } from "@/lib/types";
import { PhotoField, Status, Text } from "./ui";

export function SettingsForm({ settings }: { settings: Settings }) {
  const router = useRouter();
  const [draft, setDraft] = useState(settings);
  const [saved, setSaved] = useState(settings);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const set = <K extends keyof Settings>(name: K, value: Settings[K]) => {
    setMessage("");
    setDraft((now) => ({ ...now, [name]: value }));
  };
  const text = (name: { [K in keyof Settings]: Settings[K] extends string ? K : never }[keyof Settings], label: string, more: { lines?: number; hint?: string; type?: string } = {}) => (
    <Text label={label} value={draft[name]} onChange={(value) => set(name, value)} {...more} />
  );

  const save = async () => {
    setError("");
    setMessage("");
    const digits = draft.whatsapp.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) return setError("Write the WhatsApp number with its country code, for example +2348036116998.");
    if (draft.instagram && !/^https:\/\//.test(draft.instagram)) return setError("Write the Instagram address in full, starting with https://");
    setBusy(true);
    try {
      await saveSettings(draft);
      const kept = photoPaths(draft);
      await deletePhotos(photoPaths(saved).filter((path) => !kept.includes(path)));
      setSaved(draft);
      setMessage("Saved. The website is up to date.");
      router.refresh();
    } catch (problem) {
      setError((problem as Error).message);
    }
    setBusy(false);
  };

  return (
    <form
      className="max-w-3xl"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <Group title="Contact details">
        {text("whatsapp", "WhatsApp number", { hint: "With the country code." })}
        {text("whatsapp_message", "Message that opens in WhatsApp", { lines: 3 })}
        {text("email", "Email (optional)", { type: "email" })}
        {text("address", "Address (optional)", { hint: "Shown at the bottom of every page and on the contact page." })}
        {text("instagram", "Instagram address (optional)", { type: "url" })}
      </Group>
      <Group title="Opening of the homepage">
        {text("hero_heading", "Headline", { hint: "Five or six words fit best. The rooms behind it are your featured projects." })}
        {text("hero_line", "Line below it")}
      </Group>
      <Group title="Homepage sections">
        {text("intro", "Introduction", { lines: 3 })}
        {text("intro_note", "Smaller text beside it", { lines: 4 })}
        {text("anchor_heading", "Plumb line heading")}
        {text("work_heading", "Portfolio heading")}
        {text("services_heading", "Services heading")}
      </Group>
      <Group title="How to start">
        {text("start_heading", "Heading")}
        {text("step_one_title", "First step")}
        {text("step_one_text", "First step, text", { lines: 2 })}
        {text("step_two_title", "Second step")}
        {text("step_two_text", "Second step, text", { lines: 2 })}
        {text("step_three_title", "Third step")}
        {text("step_three_text", "Third step, text", { lines: 2 })}
      </Group>
      <Group title="Invitation to get in touch">
        {text("contact_heading", "Heading")}
        {text("contact_text", "Text", { lines: 3 })}
        <PhotoField label="Photograph" photo={draft.contact_image} onChange={(photo) => set("contact_image", photo)} />
      </Group>
      <div className="sticky bottom-0 flex flex-wrap items-center gap-4 border-t border-ink bg-mist py-4">
        <button type="submit" className="button" disabled={busy}>
          {busy ? "Saving" : "Save website text"}
        </button>
        <Status error={error} message={message || (draft !== saved ? "You have changes that are not saved." : "")} />
      </div>
    </form>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-12 grid gap-5">
      <h2 className="display text-[1.75rem]">{title}</h2>
      {children}
    </section>
  );
}
