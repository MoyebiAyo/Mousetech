"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

const rows = [
  { label: "Account number", value: "8078933943" },
  { label: "Bank", value: "OPAY" },
  { label: "Account name", value: "Ayodele Oluwasegun Moyebi" },
];

const allDetails =
  "Bank: OPAY\nAccount number: 8078933943\nAccount name: Ayodele Oluwasegun Moyebi\nTransfer reference: VIBECODE + your full name\n\nNext step: On WhatsApp (0807 893 3943), attach your payment receipt/screenshot and send a message that starts with VIBECODE and includes your full name.";

export default function PaymentDetails() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="rounded-2xl bg-black p-6 sm:p-8">
      <dl>
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 border-b border-edge py-4 first:pt-0">
            <div>
              <dt className="text-ash">{row.label}</dt>
              <dd className="text-xl font-extrabold tracking-tight">{row.value}</dd>
            </div>
            <button
              type="button"
              onClick={() => copy(row.label, row.value)}
              aria-label={`Copy ${row.label.toLowerCase()}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-edge px-4 font-bold text-orange hover:border-orange"
            >
              {copied === row.label ? <Check aria-hidden="true" className="h-5 w-5" /> : <Copy aria-hidden="true" className="h-5 w-5" />}
              {copied === row.label ? "Copied" : "Copy"}
            </button>
          </div>
        ))}
      </dl>
      <button type="button" onClick={() => copy("all", allDetails)} className={buttonClass("primary", "mt-6 w-full")}>
        {copied === "all" ? "Copied all details" : "Copy all payment details"}
      </button>
    </div>
  );
}
