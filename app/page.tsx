"use client";

import { useState } from "react";
import DualScrollModal from "@/components/DualScrollModal";

type DemoCase = "image-only" | "text-only" | "both" | null;

const shortText = (
  <div>
    <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>
      Short Text
    </h2>
    <p>This text fits within the modal. No scrolling needed here.</p>
  </div>
);

const longText = (
  <div>
    <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>
      Long Scrollable Text
    </h2>
    {Array.from({ length: 20 }, (_, i) => (
      <p key={i} style={{ marginBottom: 16 }}>
        <strong>Paragraph {i + 1}:</strong> Lorem ipsum dolor sit amet,
        consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
        et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
        dolore eu fugiat nulla pariatur.
      </p>
    ))}
  </div>
);

const cases: Record<
  Exclude<DemoCase, null>,
  { label: string; description: string; image: string; text: React.ReactNode }
> = {
  "image-only": {
    label: "Case 1: Only Image Scrolls",
    description: "Tall image + short text. Only the image pane scrolls.",
    image: "https://picsum.photos/id/1015/800/2000",
    text: shortText,
  },
  "text-only": {
    label: "Case 2: Only Text Scrolls",
    description: "Small image + long text. Only the text pane scrolls.",
    image: "https://picsum.photos/id/1025/800/300",
    text: longText,
  },
  both: {
    label: "Case 3: Both Scroll Together",
    description:
      "Tall image + long text. Both scroll together. When one ends, the other keeps going.",
    image: "https://picsum.photos/id/1035/800/2000",
    text: longText,
  },
};

export default function Home() {
  const [activeCase, setActiveCase] = useState<DemoCase>(null);

  const current = activeCase ? cases[activeCase] : null;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-100 p-8">
      <h1 className="text-2xl font-bold text-zinc-900">
        Dual Scroll Modal Demo
      </h1>
      <p className="text-zinc-500">Click a case below to test each scroll behavior</p>

      <div className="flex flex-col gap-4 sm:flex-row">
        {(Object.keys(cases) as Exclude<DemoCase, null>[]).map((key) => (
          <button
            key={key}
            onClick={() => setActiveCase(key)}
            className="flex flex-col items-start gap-1 rounded-xl border border-zinc-200 bg-white px-6 py-4 text-left shadow-sm transition-all hover:border-zinc-400 hover:shadow-md"
          >
            <span className="text-base font-semibold text-zinc-900">
              {cases[key].label}
            </span>
            <span className="text-sm text-zinc-500">
              {cases[key].description}
            </span>
          </button>
        ))}
      </div>

      {current && (
        <DualScrollModal
          isOpen={!!activeCase}
          onClose={() => setActiveCase(null)}
          imageSrc={current.image}
          imageAlt="Demo image"
        >
          {current.text}
        </DualScrollModal>
      )}
    </div>
  );
}
