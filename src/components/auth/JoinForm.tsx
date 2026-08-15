"use client";

import { Button } from "@/components/ui/Button";
import { isSupabaseConfigured, createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type Mode = "signup" | "signin";

function Field({
  id,
  label,
  type,
  value,
  onChange,
  autoComplete,
}: {
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
}) {
  const filled = value.length > 0;
  return (
    <label className="relative block">
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="peer w-full rounded-xl border border-hairline bg-surface-2 px-4 pt-5 pb-2 text-sm outline-none transition-shadow focus:border-red focus:ring-2 focus:ring-red/30"
      />
      <span
        className={cn(
          "pointer-events-none absolute left-4 text-muted transition-all duration-200",
          filled
            ? "top-1.5 text-[10px] uppercase tracking-[0.16em]"
            : "top-3.5 text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.16em]",
        )}
      >
        {label}
      </span>
    </label>
  );
}

export function JoinForm({ next }: { next: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signup");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(
    null,
  );

  const configured = isSupabaseConfigured();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!configured) {
      setMessage({
        kind: "error",
        text: "Auth is not configured yet. Add your Supabase keys to .env.local.",
      });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) throw error;
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session) {
          router.push(next || "/checkout");
          return;
        }
        setMessage({
          kind: "success",
          text: "Check your email to confirm the account, then sign in.",
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(next || "/checkout");
      }
    } catch (error) {
      setMessage({
        kind: "error",
        text: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    if (!configured) {
      setMessage({
        kind: "error",
        text: "Auth is not configured yet. Add your Supabase keys to .env.local.",
      });
      return;
    }
    const supabase = createClient();
    const origin = window.location.origin;
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next || "/checkout")}`,
      },
    });
  };

  return (
    <div>
      <div className="relative mb-8 grid grid-cols-2 rounded-full border border-hairline bg-black p-1">
        {(["signup", "signin"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            className={cn(
              "relative z-10 rounded-full py-2 text-sm transition-colors",
              mode === item ? "text-white" : "text-muted",
            )}
          >
            {mode === item ? (
              <motion.span
                layoutId="auth-tab"
                className="absolute inset-0 rounded-full bg-red"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            ) : null}
            <span className="relative">
              {item === "signup" ? "Create account" : "Sign in"}
            </span>
          </button>
        ))}
      </div>

      <Button variant="outline" size="lg" className="w-full" onClick={google}>
        Continue with Google
      </Button>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-hairline" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          or email
        </span>
        <span className="h-px flex-1 bg-hairline" />
      </div>

      <form onSubmit={submit} className="space-y-3">
        {mode === "signup" ? (
          <Field
            id="fullName"
            label="Full name"
            type="text"
            value={fullName}
            onChange={setFullName}
            autoComplete="name"
          />
        ) : null}
        <Field
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />
        <Field
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
        />

        {message ? (
          <p
            className={cn(
              "rounded-full px-4 py-2 text-center text-xs",
              message.kind === "error"
                ? "border border-red/40 bg-red/10 text-red"
                : "border border-hairline bg-surface-2 text-muted",
            )}
          >
            {message.text}
          </p>
        ) : null}

        <Button
          variant="primary"
          size="lg"
          className="w-full"
          disabled={loading}
          type="submit"
        >
          {loading ? "Please wait" : mode === "signup" ? "Create account" : "Sign in"}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-muted">
        Use the same email you&apos;ll pay with — that&apos;s how your access is unlocked.
      </p>
    </div>
  );
}
