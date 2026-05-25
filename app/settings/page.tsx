import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MockHomeFrame } from "@/components/zepto/MockHomeFrame";
import { SettingsControls } from "./SettingsControls";

export const dynamic = "force-dynamic";

export default function SettingsPage() {
  return (
    <MockHomeFrame>
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-zepto-text-sec hover:text-zepto-text mb-2"
      >
        <ArrowLeft size={16} />
        Back
      </Link>

      <div className="space-y-1">
        <h1 className="text-lg font-semibold text-zepto-text">Your Run</h1>
        <p className="text-sm text-zepto-text-sec">
          Pause or reset. Your Run is yours.
        </p>
      </div>

      <SettingsControls />

      <section className="rounded-card border border-zepto-border bg-white p-4 space-y-2">
        <h2 className="text-sm font-semibold text-zepto-text">
          What we don&apos;t do
        </h2>
        <ul className="text-xs text-zepto-text-sec space-y-1.5 leading-relaxed">
          <li>
            <span className="font-medium text-zepto-text">No selling.</span>{" "}
            Your Run never leaves your device unless you tap Share.
          </li>
          <li>
            <span className="font-medium text-zepto-text">No surveillance.</span>{" "}
            We describe patterns you already make. We don&apos;t profile you.
          </li>
          <li>
            <span className="font-medium text-zepto-text">No streaks.</span>{" "}
            Skip a week, skip a month. Your Run waits.
          </li>
          <li>
            <span className="font-medium text-zepto-text">No notifications.</span>{" "}
            Your Run appears when you open the app. Never pushes.
          </li>
        </ul>
      </section>
    </MockHomeFrame>
  );
}
