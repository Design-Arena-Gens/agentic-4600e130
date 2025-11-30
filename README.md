## Nipun Guru — AI Companion for Indian Primary Teachers

Nipun Guru helps primary teachers in India design joyful, culturally rooted learning experiences in minutes. The web app runs fully on the client and ships three creative copilots:

- **Lesson Spark Studio** — generate NEP-aware lesson flows with multilingual hooks.
- **Visual Story Weaver** — storyboard visual tales with ready-made illustration prompts.
- **Kids' Ebook Lab** — outline short ebooks packed with family extensions and reflective questions.

## Local development

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to explore the experience.

## Production build

```bash
npm run build
npm start
```

## Tech stack

- Next.js App Router with TypeScript
- Tailwind CSS for design system tokens
- Deterministic content generators in `src/lib/generator.ts`

Deploy-ready on Vercel with no additional configuration.
