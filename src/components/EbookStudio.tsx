"use client";

import { useState } from "react";
import { EbookRequest, EbookResponse, generateEbook } from "@/lib/generator";

const grades = ["1", "2", "3", "4", "5"];
const languages = ["English", "Hindi", "Bengali", "Tamil", "Marathi", "Punjabi"];
const durations = ["30", "45", "60", "90"];

const defaultRequest: EbookRequest = {
  theme: "inclusive playground adventures",
  grade: "4",
  language: "English",
  duration: "45",
};

export function EbookStudio() {
  const [form, setForm] = useState<EbookRequest>(defaultRequest);
  const [ebook, setEbook] = useState<EbookResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = (field: keyof EbookRequest, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    const result = generateEbook(form);
    setEbook(result);
    setIsGenerating(false);
  };

  return (
    <section className="rounded-3xl border border-emerald-200 bg-white/80 p-6 shadow-sm backdrop-blur-md">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-emerald-950">Kids&apos; Ebook Lab</h2>
        <p className="text-sm text-emerald-600">
          Blueprint a bilingual, NEP-aligned ebook packed with choice-based learning pathways.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <label className="col-span-2 grid gap-1 text-sm font-medium text-emerald-800 md:col-span-1">
          Theme
          <input
            value={form.theme}
            onChange={(event) => handleChange("theme", event.target.value)}
            placeholder="e.g. mindful morning routines"
            className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm text-emerald-950 shadow-inner transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium text-emerald-800">
          Grade
          <select
            value={form.grade}
            onChange={(event) => handleChange("grade", event.target.value)}
            className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm text-emerald-950 shadow-inner transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          >
            {grades.map((grade) => (
              <option key={grade} value={grade}>
                Class {grade}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium text-emerald-800">
          Primary Language
          <select
            value={form.language}
            onChange={(event) => handleChange("language", event.target.value)}
            className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm text-emerald-950 shadow-inner transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          >
            {languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium text-emerald-800">
          Session Duration (minutes)
          <select
            value={form.duration}
            onChange={(event) => handleChange("duration", event.target.value)}
            className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm text-emerald-950 shadow-inner transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          >
            {durations.map((duration) => (
              <option key={duration} value={duration}>
                {duration}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200/60 transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? "Designing chapters…" : "Generate Ebook Blueprint"}
        </button>
      </div>

      {ebook && (
        <div className="mt-8 space-y-6 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 text-sm leading-relaxed text-emerald-900">
          <div>
            <h3 className="text-xl font-semibold text-emerald-900">{ebook.workingTitle}</h3>
            <p className="text-xs uppercase tracking-wider text-emerald-600">{ebook.subtitle}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-emerald-500">
              Genre: {ebook.genre}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <ListCard heading="Learning Objectives">
                <ul className="list-disc space-y-1 pl-4">
                  {ebook.objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>
              </ListCard>
              <ListCard heading="Family Extension">
                <ul className="list-disc space-y-1 pl-4">
                  {ebook.familyExtension.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </ListCard>
            </div>
            <div className="space-y-3">
              <ListCard heading="Table of Contents">
                <ul className="list-disc space-y-1 pl-4">
                  {ebook.tableOfContents.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </ListCard>
              <ListCard heading="Chapter Spotlights">
                <ul className="space-y-2">
                  {ebook.chapterSpotlight.map((chapter) => (
                    <li key={chapter.chapter} className="rounded-lg border border-emerald-100/80 bg-white/80 p-3">
                      <p className="text-sm font-semibold text-emerald-900">{chapter.chapter}</p>
                      <p className="text-sm text-emerald-800">{chapter.summary}</p>
                      <p className="mt-2 text-xs font-medium uppercase tracking-widest text-emerald-500">
                        Reflection Prompt
                      </p>
                      <p className="text-sm text-emerald-900">{chapter.learningCorner}</p>
                    </li>
                  ))}
                </ul>
              </ListCard>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ListCard({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-emerald-100 bg-white/80 p-4 shadow-inner">
      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-500">{heading}</p>
      <div className="mt-2 text-sm text-emerald-900">{children}</div>
    </div>
  );
}

