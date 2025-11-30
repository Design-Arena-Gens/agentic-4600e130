"use client";

import { useState } from "react";
import { generateVisualStory, VisualStoryRequest, VisualStoryResponse } from "@/lib/generator";

const coreValues = ["kindness", "curiosity", "teamwork", "resilience", "respect", "empathy"];
const languages = ["English", "Hindi", "Bengali", "Gujarati", "Kannada", "Malayalam"];

const defaultRequest: VisualStoryRequest = {
  hero: "Nila the science detective",
  setting: "a colourful classroom in Kochi during Onam celebrations",
  value: "curiosity",
  language: "English",
};

export function StoryWeaver() {
  const [form, setForm] = useState<VisualStoryRequest>(defaultRequest);
  const [storyboard, setStoryboard] = useState<VisualStoryResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    const result = generateVisualStory(form);
    setStoryboard(result);
    setIsGenerating(false);
  };

  const handleChange = (field: keyof VisualStoryRequest, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section className="rounded-3xl border border-indigo-200 bg-white/80 p-6 shadow-sm backdrop-blur-md">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-indigo-950">Visual Story Weaver</h2>
        <p className="text-sm text-indigo-600">
          Spin vibrant storyboards that double as image prompts and performance scripts.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <label className="grid gap-1 text-sm font-medium text-indigo-800">
          Hero or Character
          <input
            value={form.hero}
            onChange={(event) => handleChange("hero", event.target.value)}
            placeholder="e.g. Aditi the eco-warrior"
            className="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-950 shadow-inner transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium text-indigo-800">
          Setting
          <input
            value={form.setting}
            onChange={(event) => handleChange("setting", event.target.value)}
            placeholder="e.g. a village library by the Brahmaputra River"
            className="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-950 shadow-inner transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium text-indigo-800">
          Core Value
          <select
            value={form.value}
            onChange={(event) => handleChange("value", event.target.value)}
            className="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-950 shadow-inner transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            {coreValues.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium text-indigo-800">
          Narration Language
          <select
            value={form.language}
            onChange={(event) => handleChange("language", event.target.value)}
            className="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-950 shadow-inner transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            {languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200/50 transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? "Building frames…" : "Generate Storyboard"}
        </button>
      </div>

      {storyboard && (
        <div className="mt-8 space-y-6 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6 text-sm leading-relaxed text-indigo-900">
          <div>
            <h3 className="text-xl font-semibold text-indigo-900">{storyboard.title}</h3>
            <p className="text-xs uppercase tracking-wider text-indigo-600">
              {storyboard.description}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {storyboard.frames.map((frame) => (
              <div key={frame.frameTitle} className="rounded-xl border border-white/60 bg-white/80 p-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
                  {frame.frameTitle}
                </p>
                <p className="mt-2 font-medium text-indigo-900">{frame.narrative}</p>
                <p className="mt-3 text-xs text-indigo-600">Visual Prompt</p>
                <p className="text-sm text-indigo-800">{frame.visualPrompt}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-indigo-100 bg-white/70 p-4 shadow-inner">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
              Performance Invitations
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              {storyboard.performanceIdeas.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

