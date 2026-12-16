"use client";
import { ReactNode, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = {
  question: string;
  location: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

// <details> de una FAQ que registra en GA4 cuando el usuario la despliega
// (no cuando la cierra), para saber qué preguntas generan más interés real.
export default function TrackedDetails({ question, location, defaultOpen, children }: Props) {
  const tracked = useRef(false);
  return (
    <details
      open={defaultOpen}
      onToggle={(e) => {
        if (e.currentTarget.open && !tracked.current) {
          tracked.current = true;
          trackEvent("faq_open", { location, button_text: question }, { skipClarity: true });
        }
      }}
    >
      {children}
    </details>
  );
}
