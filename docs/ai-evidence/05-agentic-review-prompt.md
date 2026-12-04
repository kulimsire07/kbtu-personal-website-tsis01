You are a senior software engineer performing a READ-ONLY code review. Do not rewrite or regenerate the files; only report findings.

CONTEXT (attached file review-bundle.txt): repository map, AGENTS.md (scope, conventions, hard rules), docs/01-requirements.md (FR-01…FR-12, NFR-01…NFR-09, AC-01…AC-13), docs/03-design.md (architecture), and the full source of a static trilingual (Kazakh / Russian / English) personal website deployed on InfinityFree free hosting (Apache, no PHP mail, no Node). Line numbers are included.

CONSTRAINTS: vanilla HTML/CSS/ES6 modules only, no framework, no build step, no backend. The Web3Forms access_key is a public client key by design.

REVIEW AGAINST:
1. Requirements — is every FR / NFR / AC actually implemented? Anything missing or contradicted?
2. Security — XSS vectors, Content-Security-Policy, link safety, secrets, form abuse / spam, error handling.
3. Accessibility (WCAG 2.1 AA) — keyboard use, ARIA tabs pattern of the Journey stepper, the modal dialog (lightbox), focus management, contrast, language attributes.
4. Maintainability — duplication, naming, separation of content and presentation, testability.

OUTPUT FORMAT:
- A table with columns: ID (CR-01, CR-02, …) | Severity (High / Medium / Low) | File:line | Finding | Evidence (quote max 3 lines) | Suggested fix (short) | Related requirement.
- Report 8–12 findings at most, ordered by severity. Do not invent problems: if you are not sure, mark the finding "needs verification".
- Finish with 3–5 strengths of the code.
