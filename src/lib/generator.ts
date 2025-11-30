type RandomFn = () => number;

const lessonStarters = [
  "Gather learners in a circle for a quick movement game that introduces the day's theme.",
  "Begin with a rhythmic clap-and-repeat chant using new vocabulary from the lesson.",
  "Start with a one-minute mindfulness exercise in both English and the home language.",
  "Play an audio clip of a familiar Indian soundscape and ask students to predict the lesson.",
  "Show a mystery object from the classroom kit and let learners guess its link to the topic.",
];

const culturalAnchors = [
  "Connect the topic to a local festival celebration that learners have experienced.",
  "Reference the nearby environment—farms, markets, or parks—to ground the concept.",
  "Invite students to recall a family tradition related to the lesson theme.",
  "Link the learning to a national icon or story from Indian history that children know.",
  "Encourage students to share a proverb in their home language that reflects the idea.",
];

const creativeCollaborations = [
  "Learners work in cooperative pairs to craft a short role play that solves the scenario.",
  "Set up thematic learning stations where groups rotate every eight minutes.",
  "Use a floor mind-map with chalk or rangoli colours for children to add their ideas.",
  "Create a rhythm band with classroom instruments to retell the concept through sound.",
  "Guide a maker challenge where groups build models from recycled materials.",
];

const assessmentIdeas = [
  "Exit tickets: learners draw and label the key idea on palm-sized cards.",
  "Peer feedback: students exchange notebooks and add one star and one wish.",
  "Gallery walk: groups display work and learners add sticky notes with observations.",
  "Think-Aloud chair: one student explains the concept as others ask clarifying questions.",
  "Learning ladder: children place stickers on a poster to show their comfort level.",
];

const differentiationMoves = [
  "Offer bilingual flashcards so emergent readers can match words and images.",
  "Provide tactile manipulatives for kinesthetic learners to explore the concept.",
  "Pair confident speakers with shy students for supportive peer mentoring.",
  "Allow learners to demonstrate understanding through drawing, movement, or storytelling.",
  "Create a challenge basket with higher-order question cards for quick finishers.",
];

const enrichmentIdeas = [
  "Invite families to contribute a short audio or video snippet expanding the theme.",
  "Upload student creations to a class Padlet for sharing with the wider school.",
  "Design a weekend scavenger hunt that applies the concept in the neighbourhood.",
  "Plan a virtual call with an expert guest from another Indian state.",
  "Set up a buddy project with another class to compare regional perspectives.",
];

const visualNarrativeFrames = [
  "Wide establishing shot showing the setting in full colour and energy.",
  "Close-up of the main character reacting with expressive body language.",
  "Dynamic diagonal composition emphasising movement or change.",
  "Over-the-shoulder view revealing a discovery or new perspective.",
  "Bird's-eye panorama highlighting community collaboration.",
  "Low-angle frame that makes a young hero appear courageous and tall.",
];

const illustrationStyles = [
  "bright gouache textures inspired by Gond artworks",
  "playful flat vectors with Madhubani-inspired patterns",
  "soft watercolour washes with delicate ink outlines",
  "bold crayon strokes layered with Warli stick figures",
  "paper-cut collage with Kalamkari motifs and vibrant palettes",
  "digital pastel style with subtle block-print overlays",
];

const sensoryDetails = [
  "the aroma of freshly made dosas wafting from the school kitchen",
  "the cool monsoon breeze ruffling colourful prayer flags",
  "the rhythmic beat of dholaks echoing across the courtyard",
  "the chatter of mynah birds perched on neem trees",
  "the sparkle of diyas reflecting on the classroom window",
  "the crunch of dried leaves under playful footsteps",
];

const characterArchetypes = [
  "Meera, a curious Class 3 explorer who loves science experiments",
  "Ayaan, a budding storyteller who sketches comics after homework",
  "Principal Dsouza, who always carries a backpack of surprise books",
  "Grandmother Kamala, a keeper of folk tales from Tamil Nadu",
  "Inspector Anvi, the school's eco-club leader with a magnifying glass",
  "Coach Rahul, who turns every maths challenge into a playground game",
];

const challengeSeeds = [
  "a mysterious glowing seed discovered near the banyan tree",
  "a classroom pet turtle that suddenly refuses to eat",
  "a kite-flying contest interrupted by unexpected weather",
  "an interschool quiz where the final question is missing",
  "a rainwater harvesting system that needs an urgent fix",
  "a library book with blank pages that reveal hidden ink in moonlight",
];

const resolutionBeats = [
  "children crowd-source ideas from families and assemble a joyful solution map",
  "the class experiments with traditional wisdom and modern science to solve it",
  "a multilingual poem becomes the key to unlocking the mystery",
  "students collaborate with local artisans to build the missing piece",
  "the eco-club models kindness by teaching younger classes the new skill",
];

const ebookGenres = [
  "STEM adventure",
  "value education story",
  "heritage travels diary",
  "eco-guardian mission",
  "wellness and mindfulness guide",
  "art integrated storybook",
];

const learningObjectives = [
  "Identify and explain the core concept using age-appropriate language.",
  "Collaborate with peers to co-create a visual or performance artefact.",
  "Reflect on personal connections to the theme through journaling.",
  "Apply problem-solving steps to a real-world classroom scenario.",
  "Use bilingual vocabulary to expand expressive communication.",
  "Demonstrate empathy and inclusion during group work routines.",
];

const activityNudges = [
  "Design a comic strip retelling the learning from each chapter.",
  "Record a short podcast episode summarising the big idea.",
  "Create a floor mural that celebrates the characters' journey.",
  "Host a mini exhibition where learners pitch their favourite chapter.",
  "Craft QR codes that link to student-created audio glossaries.",
  "Develop a buddy reading program pairing older and younger students.",
];

const reflectionPrompts = [
  "How did the character show courage or kindness today?",
  "What new word did you use confidently in two languages?",
  "Where can we apply this learning in our school or home?",
  "Who helped you learn this week and how will you thank them?",
  "What part of the story made you curious to ask more questions?",
];

export interface LessonPlanRequest {
  subject: string;
  grade: string;
  focusArea: string;
  language: string;
  duration: string;
}

export interface VisualStoryRequest {
  hero: string;
  setting: string;
  value: string;
  language: string;
}

export interface EbookRequest {
  theme: string;
  grade: string;
  language: string;
  duration: string;
}

export interface LessonPlanResponse {
  title: string;
  hook: string;
  culturalConnect: string;
  activities: string[];
  assessment: string;
  differentiation: string;
  enrichment: string;
  competencyLink: string;
  materials: string[];
  languageNotes: string;
}

export interface VisualStoryResponse {
  title: string;
  description: string;
  frames: Array<{
    frameTitle: string;
    narrative: string;
    visualPrompt: string;
  }>;
  performanceIdeas: string[];
}

export interface EbookResponse {
  workingTitle: string;
  subtitle: string;
  genre: string;
  objectives: string[];
  tableOfContents: string[];
  chapterSpotlight: Array<{
    chapter: string;
    summary: string;
    learningCorner: string;
  }>;
  familyExtension: string[];
}

const competencyConnections: Record<string, string> = {
  english:
    "Linked to National Education Policy (NEP) emphasis on multilingual and experiential literacy.",
  maths:
    "Connects with NCF Foundational Numeracy goals around reasoning and playful problem-solving.",
  science:
    "Supports EVS competencies in observing, questioning, and designing simple investigations.",
  arts:
    "Aligned with Art Integrated Learning guidelines encouraging local art forms and expression.",
  social:
    "Weaves in citizenship values from Nai Talim and Social Science competency frameworks.",
};

const materialBundles = [
  "story dice, flashcards, chart paper, rangoli colours",
  "recycled cardboard, craft sticks, safe scissors, glue",
  "musical instruments, fabric scraps, floor tape",
  "digital tablet, projector, QR cards, headphone station",
  "science kits, magnifying glasses, plant cuttings, journals",
];

function createSeededRandom(seed: string): RandomFn {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i += 1) {
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  }
  return () => {
    h += (h << 13) >>> 0;
    h ^= h >>> 7;
    h += (h << 3) >>> 0;
    h ^= h >>> 17;
    h += (h << 5) >>> 0;
    return (h & 0xffffffff) / 0xffffffff;
  };
}

function sample<T>(items: T[], random: RandomFn): T {
  const index = Math.floor(random() * items.length);
  return items[Math.min(items.length - 1, Math.max(0, index))];
}

function titleCase(input: string) {
  return input
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function generateLessonPlan({
  grade,
  subject,
  focusArea,
  language,
  duration,
}: LessonPlanRequest): LessonPlanResponse {
  const seed = `${grade}-${subject}-${focusArea}-${language}-${duration}-${Date.now()}`;
  const random = createSeededRandom(seed);
  const formattedSubject = subject.toLowerCase();

  return {
    title: `${titleCase(focusArea)} Quest for Class ${grade}`,
    hook: sample(lessonStarters, random),
    culturalConnect: sample(culturalAnchors, random),
    activities: [
      `Mini lesson: Guide learners through a quick concept map on "${focusArea}" using ${sample(
        sensoryDetails,
        random,
      )}.`,
      sample(creativeCollaborations, random),
      `Reflection circle: students share one sentence in ${language} and another in English describing their new understanding.`,
    ],
    assessment: sample(assessmentIdeas, random),
    differentiation: sample(differentiationMoves, random),
    enrichment: sample(enrichmentIdeas, random),
    competencyLink:
      competencyConnections[formattedSubject as keyof typeof competencyConnections] ??
      "Supports curiosity, collaboration, and joyful inclusive classrooms.",
    materials: sample(materialBundles, random).split(", "),
    languageNotes: `Encourage translanguaging moments by capturing key phrases on the board in both ${language} and English.`,
  };
}

export function generateVisualStory({
  hero,
  setting,
  value,
  language,
}: VisualStoryRequest): VisualStoryResponse {
  const seed = `${hero}-${setting}-${value}-${language}-${Date.now()}`;
  const random = createSeededRandom(seed);
  const title = `${titleCase(hero)} and the ${titleCase(value)} Trail`;
  const resolution = sample(resolutionBeats, random);

  const frames = Array.from({ length: 4 }).map((_, index) => {
    const frameTitle = `Frame ${index + 1}`;
    const challenge = sample(challengeSeeds, random);
    const closingLine =
      index === 3
        ? `Together they celebrate as ${resolution}.`
        : `${titleCase(hero)} leads friends to demonstrate ${value}.`;
    const narrative = `${sample(characterArchetypes, random)} arrives at ${setting} where ${challenge}. ${closingLine}`;
    const visualPrompt = `Illustrate ${hero} in ${setting} using ${sample(
      illustrationStyles,
      random,
    )}, focus on ${sample(visualNarrativeFrames, random)} and hint at ${sample(
      sensoryDetails,
      random,
    )}.`;
    return { frameTitle, narrative, visualPrompt };
  });

  return {
    title,
    description: `Storyboard in ${language} with English captions highlighting ${value}. Encourage learners to co-create dialogues.`,
    frames,
    performanceIdeas: [
      `Students choreograph a tableau representing ${value} while narrating bilingually.`,
      `Set up a puppet theatre retelling the story with improvised dialogues.`,
      `Invite learners to design AR-style flashcards that trigger each frame's narration.`,
    ],
  };
}

export function generateEbook({
  theme,
  grade,
  language,
  duration,
}: EbookRequest): EbookResponse {
  const seed = `${theme}-${grade}-${language}-${duration}-${Date.now()}`;
  const random = createSeededRandom(seed);

  const objectives = Array.from({ length: 3 }).map(() => sample(learningObjectives, random));
  const toc = Array.from({ length: 5 }).map(
    (_, idx) => `${idx + 1}. ${titleCase(sample(activityNudges, random))}`,
  );
  const chapters = Array.from({ length: 3 }).map((_, idx) => {
    const chapterTitle = `Chapter ${idx + 1}: ${titleCase(theme)} in Action`;
    return {
      chapter: chapterTitle,
      summary: `Learners accompany the protagonists through ${theme} challenges tailored for Class ${grade}, exploring new perspectives each time.`,
      learningCorner: sample(reflectionPrompts, random),
    };
  });

  return {
    workingTitle: `${titleCase(theme)} Explorers of Class ${grade}`,
    subtitle: `A ${duration} minute journey that blends ${language} storytelling with joyful practice.`,
    genre: sample(ebookGenres, random),
    objectives,
    tableOfContents: toc,
    chapterSpotlight: chapters,
    familyExtension: [
      "Send home a bilingual letter inviting families to co-read and annotate favourite sections.",
      "Include a QR code linking to an audio narration recorded by students.",
      "Suggest a weekend activity where children interview community members about the theme.",
    ],
  };
}
