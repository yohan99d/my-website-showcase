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

- Keep the Services overview at `/services` and place each core service in a separate leaf page under `/services/`; use a shared data-driven detail template so service pages stay consistent.
- Serve images, logos and downloads as plain files in `public/` (not `.asset.json` CDN pointers); the site is hosted as a static cPanel export and run on localhost, where the Lovable CDN path doesn't exist.
