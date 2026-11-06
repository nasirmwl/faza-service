"use client";

import { useState, useTransition } from "react";
import { saveSection, uploadImage } from "@/app/admin/actions";
import { Button } from "./ui";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type OnChange = (value: Json) => void;

const ICONS = [
  "plumbing",
  "water-heater",
  "garbage-disposal",
  "general-repairs",
  "fast-reliable",
  "trained-team",
  "quality-work",
];

const inputClass = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none focus:border-blue";
const smallButton = "rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-bold text-ink hover:border-blue";

function humanize(key: string) {
  const words = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

const isImageKey = (key: string) => /image|logo|background/i.test(key) && !/alt/i.test(key);

// A blank copy of an existing item, used by "Add".
function blank(value: Json): Json {
  if (typeof value === "string") return "";
  if (typeof value === "boolean") return false;
  if (Array.isArray(value)) return [];
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, blank(v)]));
  }
  return value;
}

function ImageField({ value, onChange }: { value: string; onChange: OnChange }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function upload(file: File | undefined) {
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    setError("");
    startTransition(async () => {
      const result = await uploadImage(form);
      if (result.url) onChange(result.url);
      else setError(result.error ?? "Upload failed.");
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      {value ? (
        // Any uploaded size or host, so a plain img rather than next/image.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="h-24 w-36 rounded-xl border border-line bg-white object-cover" />
      ) : (
        <div className="h-24 w-36 rounded-xl border border-dashed border-line" />
      )}
      <div>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={pending}
          onChange={(event) => upload(event.target.files?.[0])}
          className="block text-sm"
        />
        <p className="mt-1 text-xs text-muted">{pending ? "Uploading..." : "JPG, PNG or WebP, up to 4 MB"}</p>
        {error ? <p className="mt-1 text-sm font-medium text-red-600">{error}</p> : null}
      </div>
    </div>
  );
}

function Field({ name, value, onChange }: { name: string; value: Json; onChange: OnChange }) {
  if (Array.isArray(value)) {
    return <ListField name={name} value={value} onChange={onChange} />;
  }

  if (value && typeof value === "object") {
    return (
      <fieldset className="space-y-4 rounded-2xl border border-line bg-white/60 p-5">
        <legend className="px-2 text-sm font-extrabold text-navy">{humanize(name)}</legend>
        {Object.entries(value).map(([key, item]) => (
          <Field key={key} name={key} value={item} onChange={(next) => onChange({ ...value, [key]: next })} />
        ))}
      </fieldset>
    );
  }

  let control;
  if (typeof value === "boolean") {
    control = <input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5" />;
  } else if (name === "icon") {
    control = (
      <select value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} className={inputClass}>
        <option value="">Choose an icon</option>
        {ICONS.map((icon) => (
          <option key={icon} value={`/assets/icons/${icon}.svg`}>
            {humanize(icon.replace(/-/g, " "))}
          </option>
        ))}
      </select>
    );
  } else if (isImageKey(name)) {
    control = <ImageField value={String(value ?? "")} onChange={onChange} />;
  } else if (String(value ?? "").length > 70) {
    control = <textarea rows={3} value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} className={inputClass} />;
  } else {
    control = <input value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} className={inputClass} />;
  }

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-ink">{humanize(name)}</span>
      {control}
    </label>
  );
}

function ListField({ name, value, onChange }: { name: string; value: Json[]; onChange: OnChange }) {
  function move(from: number, to: number) {
    const next = [...value];
    next.splice(to, 0, next.splice(from, 1)[0]);
    onChange(next);
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-extrabold text-navy">{humanize(name)}</p>
      {value.map((item, index) => (
        <div key={index} className="space-y-3 rounded-2xl border border-line bg-white/60 p-4">
          <Field
            name={`Item ${index + 1}`}
            value={item}
            onChange={(next) => onChange(value.map((old, i) => (i === index ? next : old)))}
          />
          <div className="flex gap-2">
            <button type="button" disabled={index === 0} onClick={() => move(index, index - 1)} className={smallButton}>
              Up
            </button>
            <button type="button" disabled={index === value.length - 1} onClick={() => move(index, index + 1)} className={smallButton}>
              Down
            </button>
            <button type="button" onClick={() => onChange(value.filter((_, i) => i !== index))} className={`${smallButton} text-red-600`}>
              Remove
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...value, value.length ? blank(value[0]) : ""])}
        className={smallButton}
      >
        Add
      </button>
    </div>
  );
}

export function ContentEditor({
  sectionKey,
  initial,
}: {
  sectionKey: string;
  initial: Record<string, unknown>;
}) {
  const [data, setData] = useState(initial as { [key: string]: Json });
  const [message, setMessage] = useState("");
  const [saving, startSaving] = useTransition();

  function save() {
    setMessage("");
    startSaving(async () => {
      const result = await saveSection(sectionKey, data);
      setMessage(result.error ?? "Saved. The live site is updated.");
    });
  }

  return (
    <div className="space-y-5">
      {Object.entries(data).map(([key, value]) => (
        <Field key={key} name={key} value={value} onChange={(next) => setData({ ...data, [key]: next })} />
      ))}
      <div className="sticky bottom-4 flex items-center gap-4 rounded-2xl border border-line bg-white p-3 shadow-[0_8px_28px_rgba(26,56,106,0.12)]">
        <Button type="button" size="sm" disabled={saving} onClick={save}>
          {saving ? "Saving..." : "Save"}
        </Button>
        {message ? <p className="text-sm font-medium text-ink">{message}</p> : null}
      </div>
    </div>
  );
}
