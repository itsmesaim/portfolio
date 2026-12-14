"use client";

import dynamic from "next/dynamic";
import { useWhenNear } from "@/hooks/useWhenNear";

const JourneySection = dynamic(
  () =>
    import("@/components/sections/Journey/JourneySection").then(
      (m) => m.JourneySection,
    ),
  { ssr: false },
);

const ContactSection = dynamic(
  () =>
    import("@/components/sections/Contact/ContactSection").then(
      (m) => m.ContactSection,
    ),
  { ssr: false },
);

export function DeferredSections() {
  const [ref, near] = useWhenNear("480px");
  return (
    <div ref={ref}>
      {near ? (
        <>
          <JourneySection />
          <ContactSection />
        </>
      ) : null}
    </div>
  );
}
