## 2025-09-09 – Kickoff scaffolding for mograph-magician

- Created spell scaffold under `src/spells/mograph-magician/` per spec:
  - components: ChatInterface, MotionCanvasRenderer, CodeEditor, InspectorPanel, ExportControls, ProjectManager
  - stores: `mographStore.ts` (writable), `animationStore.ts` (writable)
  - types: `mograph.ts` with `ExportSettings`
- Added route `src/routes/spells/mograph-magician/+page.svelte` with split view (left: project/chat/inspector/export; right: preview + code).
- Fixed Svelte 5 rune usage in non-component files by switching to Svelte stores.
- Node engines: switched to Node v22.12.0 via nvm to satisfy SvelteKit/Vite engines.
- Installed runtime libs: `ai` (Vercel AI SDK), `@supabase/supabase-js`, `@motion-canvas/core`, `@motion-canvas/2d`, `@ffmpeg/ffmpeg`, `@ffmpeg/util`, `monaco-editor`.
- Linting now clean aside from initial svelte.config adapter error which resolved after full install.

Next steps:
- Wire ChatInterface to Vercel AI SDK (client actions + API route).
- Integrate Motion Canvas preview (player) and minimal demo scene runner.
- Add Monaco editor integration and sync with generated code store.
- Add Supabase scaffolding for projects (auth later).


### Motion Canvas integration notes
- The official `@motion-canvas/vite-plugin` currently peers against `vite@4.x || 5.x`. Our project uses Vite 7, so direct plugin install fails.
- Options:
  - Downgrade Vite to 5 for full TSX-based scenes/projects.
  - Keep Vite 7 and embed the `motion-canvas-player` web component, loading a prebuilt project bundle via `src`.
- For now, we’ll keep a placeholder preview and proceed with chat + UI. If we want a working preview next, recommend: downgrade to Vite 5 and add the plugin.

### AI SDK 5
- We scaffolded a streaming chat endpoint and client hookup. See AI SDK 5 overview for typed chat patterns and persistence strategies: [AI SDK 5](https://vercel.com/blog/ai-sdk-5)

