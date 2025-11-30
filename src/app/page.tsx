import { LessonSpark } from "@/components/LessonSpark";
import { StoryWeaver } from "@/components/StoryWeaver";
import { EbookStudio } from "@/components/EbookStudio";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-4 py-16 md:px-10 lg:px-16">
      <header className="relative overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white/80 p-10 shadow-lg backdrop-blur">
        <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-br from-amber-200/40 via-indigo-200/30 to-emerald-200/40 blur-3xl lg:block" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 shadow-sm">
              Made for Indian Primary Teachers
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Nipun Guru <span className="text-transparent bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 bg-clip-text">AI</span>{" "}
              Companion
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600">
              Unlock instantly usable lesson arcs, vibrant visual stories, and inclusive ebooks tailored to
              your learners&apos; language, culture, and curiosity. Thoughtfully aligned with NEP 2020 and Art
              Integrated Learning.
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-medium text-zinc-600">
              <FeatureBadge>Multilingual scaffolds</FeatureBadge>
              <FeatureBadge>NEP &amp; NCF cues</FeatureBadge>
              <FeatureBadge>Image + performance prompts</FeatureBadge>
              <FeatureBadge>Bite-size parent connect</FeatureBadge>
            </div>
          </div>
          <div className="relative mt-6 w-full max-w-xs rounded-3xl border border-white/60 bg-gradient-to-br from-amber-100/80 via-white/80 to-indigo-100/80 p-6 shadow-inner shadow-amber-100/50 md:mt-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">
              Quick Start Ideas
            </p>
            <ul className="mt-4 space-y-3 text-sm text-zinc-700">
              <li>✨ Ask for Class 2 EVS lesson and get a full, playful flow.</li>
              <li>🎨 Feed a core value to receive a ready storyboard and visual prompts.</li>
              <li>📚 Describe a theme and co-create a bilingual ebook outline.</li>
            </ul>
            <p className="mt-4 text-xs text-zinc-500">
              Tip: Use a mix of English + home language keywords for richer localisation.
            </p>
          </div>
        </div>
      </header>

      <div className="grid gap-8">
        <LessonSpark />
        <StoryWeaver />
        <EbookStudio />
      </div>

      <footer className="pb-10 text-xs text-zinc-500">
        Built to celebrate joyful Indian classrooms. Share feedback with your fellow teachers in{" "}
        <span className="font-semibold text-zinc-600">Nipun Guru</span>.
      </footer>
    </main>
  );
}

function FeatureBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white/70 px-4 py-1 shadow-sm">
      {children}
    </span>
  );
}
