"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { site } from "@/content/site";
import { PLAY_UNMUTED_KEY } from "@/lib/access";

export default function AccessPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Incorrect access code");
        return;
      }
      // Keep SPA navigation so the unlock click's user-activation can unlock audio
      sessionStorage.setItem(PLAY_UNMUTED_KEY, "1");
      router.replace("/");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center">
        <Image
          src="/logo.png"
          alt={`${site.name} logo`}
          width={88}
          height={88}
          className="mx-auto h-[88px] w-[88px] rounded-full"
          priority
        />
        <h1 className="mt-6 font-display text-3xl font-semibold text-ink">{site.name}</h1>
        <p className="mt-2 text-ink-2">Enter the access code to view this site.</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4 text-left">
          <label htmlFor="access-code" className="mb-1.5 block text-sm font-semibold text-ink">
            Access code
          </label>
          <input
            id="access-code"
            type="password"
            autoComplete="off"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-ink focus:border-brand focus:outline-none focus:ring-4 focus:ring-gold/25"
            placeholder="Enter code"
            required
          />
          {error && (
            <p className="text-sm text-danger" role="alert">
              {error}
            </p>
          )}
          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "Checking…" : "Enter site"}
          </button>
        </form>
      </div>
    </div>
  );
}
