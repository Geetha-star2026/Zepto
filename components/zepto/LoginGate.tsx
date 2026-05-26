"use client";

import * as React from "react";

const LOGIN_KEY = "zepto-yourun-logged-in";

export function LoginGate({ children }: { children: React.ReactNode }) {
  const [loggedIn, setLoggedIn] = React.useState<boolean | null>(null);
  const [phone, setPhone] = React.useState("");

  React.useEffect(() => {
    setLoggedIn(localStorage.getItem(LOGIN_KEY) === "1");
  }, []);

  if (loggedIn === null) return null;

  if (loggedIn) return <>{children}</>;

  const canSubmit = phone.replace(/\D/g, "").length === 10;

  return (
    <div className="min-h-screen bg-zepto-purple flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight">
              <span className="text-white">zep</span>
              <span className="text-purple-300">to</span>
            </h1>
            <p className="text-purple-200 text-sm">
              Groceries &amp; more, delivered in minutes
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 space-y-5 shadow-2xl">
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-semibold text-zepto-text mb-2"
              >
                Enter your mobile number
              </label>
              <div className="flex items-center gap-2 border-2 border-zepto-border rounded-xl px-3 py-3 focus-within:border-zepto-accent transition">
                <span className="text-sm font-medium text-zepto-text-sec shrink-0">
                  +91
                </span>
                <div className="w-px h-5 bg-zepto-border" />
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  className="flex-1 text-sm outline-none bg-transparent text-zepto-text placeholder:text-zepto-text-mute"
                  autoFocus
                />
              </div>
            </div>

            <button
              type="button"
              disabled={!canSubmit}
              onClick={() => {
                localStorage.setItem(LOGIN_KEY, "1");
                setLoggedIn(true);
              }}
              className="w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wide transition disabled:opacity-40 disabled:cursor-not-allowed bg-zepto-accent text-white hover:bg-zepto-accent-hov"
            >
              Continue
            </button>

            <p className="text-[11px] text-zepto-text-mute text-center leading-relaxed">
              By continuing, you agree to our Terms of Service &amp; Privacy
              Policy
            </p>
          </div>
        </div>
      </div>

      <footer className="py-4 text-center">
        <p className="text-[10px] text-purple-300/60">
          Buildathon prototype — not affiliated with Zepto
        </p>
      </footer>
    </div>
  );
}
