# Exchange 06 — Debugging (deployment: FTP upload error 451)
Tool: Claude (claude.ai) · Model: Claude Opus 5.5 · Date: 2026-12-04/05
Stage: Debugging

> Honesty note: the conversation was held in Russian over several turns and the
> original wording was not preserved verbatim. Prompts and responses below are
> SUMMARIES written afterwards; facts, commands and results are accurate.

## Prompt 1 (summary — original wording not preserved)
I pasted the terminal log of my curl FTP upload script: 14 files uploaded, but
`index.html` and `css/styles.css` failed with `curl: (18) ... got 451`, also on retry.
I wrote that I had a problem and asked what to do.

## Response 1 (summary)
- First hypothesis: the host's upload filter rejects text files that contain inline
  `data:` URIs (both failing files had them).
- Gave a script that moved the inline SVG data URIs into separate files in `assets/`
  and re-uploaded the two files.
- Asked me to log the problem as defect D-10.

## Prompt 2 (summary — original wording not preserved)
I sent the output: the data URIs were removed, but both files still failed with 451.
I then ran the binary-search diagnostic script and sent its output:
`index.html` first rejected at line 230 of 393 (≈15 KB);
`css/styles.css` first rejected at line 318 of 509 — an empty line (14 404 bytes).

## Response 2 (summary)
- The data-URI hypothesis was disproved: an empty line cannot be "dangerous content".
  The real boundary is size: 14 403 B passed, 14 404 B failed. The host rejects text
  files larger than ~14 KB over FTPS (TLS); smaller files and binary images pass.
- Test A: upload the two files over plain FTP (without `--ssl`).
- Because plain FTP sends the password unencrypted, change the FTP password afterwards.
- Keep the data URIs as separate files and tighten the CSP (`img-src 'self'`).
- Document D-10 and the hosting limitation honestly in the report.

## My evaluation
- Used: binary-search upload script, plain-FTP workaround (Test A), password rotation, stricter CSP.
- Rejected/changed: the first hypothesis (inline data: URIs trigger the host filter) was disproved by my own test run.
- Verified: uploads succeeded; the live site loads every asset with status 200 (Network panel).
