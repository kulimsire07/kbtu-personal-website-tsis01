# Exchange 02 — Implementation (first version)
Tool: Bolt.new (free plan) · Date: 2026-12-04 00:29

Prompt: see 02-bolt-v1-prompt.md

## Response
Let me look at the current project state first.

I'll build the static v1 site from your spec: plain HTML/CSS/vanilla ES modules, three languages, no frameworks, with the exact file layout from the prompt. (I won't run git or clipboard commands — I'll just create the files; you can commit them yourself.)

Now the three scripts and the three locale files.

Now let me verify all files are in place and the i18n keys used in HTML exist in every locale.

Version 1 of your static site is built exactly to the spec. All 79 text keys are verified to exist in Kazakh, Russian, and English, so nothing will show up untranslated or blank.

What you get on the single page: sticky glass nav with language switcher (no page reload, scroll kept), reading progress bar, hero with your portrait, journey timeline, education, subjects, projects with your two GitHub-linked/concept cards, an accessible image lightbox, future plans, the Web3Forms contact form with localized validation and a honeypot, and the footer privacy statement. Images gracefully reserve space if missing, and everything respects reduced-motion settings.

Two things to note: I didn't run the browser preview, so do a quick visual pass — and the form really does send to Web3Forms with the key from your prompt, so a test submission will land in your inbox. I skipped the git commit and clipboard steps since those are terminal actions on your side. Add `assets/profile.jpg`, `art1.jpg`, `art2.jpg`, and `horse.jpg` when ready.
