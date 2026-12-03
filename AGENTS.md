<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules

- Resume card metadata (updated date, file size) is derived from `src/assets/resume.pdf.asset.json` (`created_at`, `size`), so replacing the resume means re-creating that pointer and the matching `public/` copy — never hardcode these values.
- The resume download total is a single shared row in the `resume_stats` table, incremented only through the `increment_resume_downloads()` database function; every download button must call `recordResumeDownload()` so all entry points count.
- The resume viewer splits by viewport: phone-sized screens get the quick-action card (native fullscreen PDF link plus an embedded PDF preview) and skip react-pdf entirely, while wider screens keep the canvas pages; the breakpoint lives in `src/lib/mobile-viewport.ts` and must be measured in an effect so the server render and first client render match.
- Pipeline tool tiles share sizing and contrast tokens in global CSS for both stage cards and detail drawers, so mobile visibility fixes apply consistently without changing individual brand assets.
- Keep stage order, numbering, filters, and simulator totals derived from PIPELINE_STAGES so additions stay consistent across the pipeline.
- Serve the Google GCR logo from its explicit static public SVG path for deployment portability; retain the old CDN pointer outside public for earlier deployments that still reference it.
- Serve supply-chain project logos from static `/tech/` copies with retained asset pointers; use the official GitHub mark for Artifact Attestations, which has no separate product logo.

- Locate pipeline stages by stable IDs in tests and derive total uniqueness from the stage collection, so stage additions do not invalidate unrelated assertions.
- Use `npm test` or `bun test` for the shared Bun test suite; the npm script delegates to Bun so CI uses the same runner.
