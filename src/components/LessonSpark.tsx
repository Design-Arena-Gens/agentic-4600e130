"use client";

import { useMemo, useState } from "react";
import { generateLessonPlan, LessonPlanRequest, LessonPlanResponse } from "@/lib/generator";

const grades = ["1", "2", "3", "4", "5"];
const subjects = ["English", "Maths", "Science", "Arts", "Social Studies"];
const languages = ["English", "Hindi", "Bengali", "Marathi", "Tamil", "Telugu"];
const durations = ["30", "45", "60"];

const defaultRequest: LessonPlanRequest = {
  grade: "3",
  subject: "English",
  focusArea: "community helpers",
  language: "English",
  duration: "30",
};

export function LessonSpark() {
  const [form, setForm] = useState<LessonPlanRequest>(defaultRequest);
  const [plan, setPlan] = useState<LessonPlanResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const subtitle = useMemo(() => {
    return `Design a joyful, multilingual lesson arc tailored for Class ${form.grade} learners.`;
  }, [form.grade]);

  const handleSubmit = () => {
    setIsGenerating(true);
    const output = generateLessonPlan(form);
    setPlan(output);
    setIsGenerating(false);
  };

  const handleChange = (field: keyof LessonPlanRequest, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section className="rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-sm backdrop-blur-md">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-zinc-900">Lesson Spark Studio</h2>
        <p className="text-sm text-zinc-600">{subtitle}</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="grid gap-4">
          <label className="grid gap-1 text-sm font-medium text-zinc-700">
            Grade
            <select
              value={form.grade}
              onChange={(event) => handleChange("grade", event.target.value)}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-inner transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              {grades.map((grade) => (
                <option key={grade} value={grade}>
                  Class {grade}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium text-zinc-700">
            Subject
            <select
              value={form.subject}
              onChange={(event) => handleChange("subject", event.target.value)}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-inner transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium text-zinc-700">
            Focus Area
            <input
              value={form.focusArea}
              onChange={(event) => handleChange("focusArea", event.target.value)}
              placeholder="language skills, fractions, local ecology…"
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-inner transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </label>
        </div>
        <div className="grid gap-4">
          <label className="grid gap-1 text-sm font-medium text-zinc-700">
            Home Language Support
            <select
              value={form.language}
              onChange={(event) => handleChange("language", event.target.value)}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-inner transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              {languages.map((language) => (
                <option key={language} value={language}>
                  {language}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium text-zinc-700">
            Duration (minutes)
            <select
              value={form.duration}
              onChange={(event) => handleChange("duration", event.target.value)}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-inner transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              {durations.map((duration) => (
                <option key={duration} value={duration}>
                  {duration}
                </option>
              ))}
            </select>
          </label>
          <button
            onClick={handleSubmit}
            disabled={isGenerating}
            className="mt-auto rounded-full bg-gradient-to-r from-amber-500 via-pink-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-200/40 transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isGenerating ? "Crafting lesson…" : "Generate Lesson Flow"}
          </button>
        </div>
      </div>

      {plan && (
        <div className="mt-8 space-y-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-6 text-sm leading-relaxed text-zinc-800">
          <div>
            <h3 className="text-lg font-semibold text-amber-800">{plan.title}</h3>
            <p className="text-xs uppercase tracking-wide text-amber-600">
              Competency Link: {plan.competencyLink}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <Detail heading="Hook">{plan.hook}</Detail>
              <Detail heading="Cultural Bridge">{plan.culturalConnect}</Detail>
              <Detail heading="Assessment">{plan.assessment}</Detail>
              <Detail heading="Differentiation">{plan.differentiation}</Detail>
            </div>
            <div className="space-y-3">
              <Detail heading="Learning Flow">
                <ul className="list-disc pl-4">
                  {plan.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </Detail>
              <Detail heading="Materials">{plan.materials.join(", ")}</Detail>
              <Detail heading="Language Moves">{plan.languageNotes}</Detail>
              <Detail heading="Enrichment">{plan.enrichment}</Detail>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Detail({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-amber-100 bg-white/70 p-4 shadow-inner">
      <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{heading}</p>
      <div className="mt-2 text-sm text-zinc-800">{children}</div>
    </div>
  );
}

