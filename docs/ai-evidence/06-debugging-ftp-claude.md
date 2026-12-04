# Exchange 06 — Debugging (deployment: FTP upload error 451)
Tool: Claude (claude.ai) · Model: Claude Opus 5.5 · Date: 2026-12-04/05
Stage: Debugging

## Prompt 1 (terminal log: index.html and styles.css rejected with 451)

I am deploying my personal portfolio website (TSIS01) to InfinityFree (htdocs) and hit an upload issue. When uploading files over FTPS to ftp://ftpupload.net/htdocs/, 14 files uploaded successfully (✔), including .htaccess, assets/*, js/*, and locales/*.json, but two files failed with `curl: (18) server did not report OK, got 451`:
✖ css/styles.css
✖ index.html

Retrying just `css/styles.css` and `index.html` also returned `curl: (18) server did not report OK, got 451`. Subsequent `curl -I` / `curl -IL` checks on `http://eleonora-tursynkul.freedev.app/` returned `curl: (52) Empty reply from server`, and `curl -s https://eleonora-tursynkul.freedev.app/css/styles.css | grep -c "PT-01"` returned `0`.

I have a problem getting these two files uploaded and verifying the live endpoint. How should I diagnose and resolve this?

## Response 1

The FTP upload error `curl: (18) server did not report OK, got 451` on `css/styles.css` and `index.html` while 14 other files succeeded points to a server-side upload rejection or restriction on those specific transfers rather than a failure in your local test suite (which still passes 16/16 checks).

To investigate and fix this systematically:
1. Check whether `css/styles.css` and `index.html` differ structurally or by size/encoding from the files that uploaded cleanly, and avoid embedding `data:` URIs where separate asset files (such as `assets/favicon.svg` or `assets/zoom.svg`) can be used instead.
2. Verify upload behavior with a small test transfer (`test.txt`) and inspect where the transfer is rejected.
3. Check the live site in a browser (`https://eleonora-tursynkul.freedev.app`, with hard refresh Cmd+Shift+R if needed) because `curl` from CLI can receive an empty reply (`curl: (52)`) due to host bot protection or incomplete upload/propagation. If the domain is still inactive or pending in `dash.infinityfree.com`, check the account status.
4. Log this deployment issue as defect `D-10` in `docs/05-defects-log.md` and document any resulting hosting limitation honestly in your report.


## Prompt 2 (output of the binary-search diagnostic script)

Here is the line-by-line upload boundary diagnostic for the two rejected files:

===== index.html =====
First rejected line: 230 of 393 (15120 bytes up to it)
Line 230: `<p data-i18n="a2.text">Admitted to the Architecture programme at CEU Cardenal Herrera University (Spain) with a grant. I chose to stay in Kazakhstan and study Information Systems at KBTU.<`

===== css/styles.css =====
First rejected line: 318 of 509 (14404 bytes up to it)
Line 318: (blank line)

What does this tell us, and how can we test workarounds? 

## Response 2

This boundary diagnostic refutes the assumption that specific suspicious content on line 230 or line 318 caused the rejection: in `css/styles.css`, the transfer stops right after line 317 (14,403 bytes) at a blank line (14,404 bytes), and in `index.html` rejection occurs around ~15 KB. Meanwhile, smaller text files (`.js`, `.json`, `.svg`, `.htaccess` under ~14 KB) and binary `.jpg` assets uploaded without hitting that threshold.

This indicates a size/transfer threshold or filter behavior on the free host's upload path (`D-10`). To test workarounds without guessing:
1. Test plain FTP (`without --ssl`) vs. FTPS to see if TLS/FTPS session handling affects the transfer.
2. Test uploading as `.txt` and renaming on the server (`RNFR` / `RNTO`), or uploading via the InfinityFree File Manager (`htdocs` and `htdocs/css`), keeping any file sizes/structure within the host's limits if needed.
3. Record the empirical diagnosis and workaround in `D-10` (`docs/05-defects-log.md`) and note the free-hosting constraint accurately in the report.


## My evaluation
- Used: binary-search upload script, plain-FTP workaround (Test A), password rotation, stricter CSP.
- Rejected/changed: the first hypothesis (inline data: URIs trigger the host filter) was disproved by my own test run.
- Verified: uploads succeeded; the live site loads every asset with status 200 (Network panel).
