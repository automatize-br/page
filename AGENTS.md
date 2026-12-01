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

- Keep marketing-page visual values in semantic tokens; this preserves consistent theming across sections.
- Keep the “Como funciona” section as a full-width dark band with a constrained two-column content grid; this preserves the approved visual transition and hierarchy.
- Keep the growth-program section directly before the footer with a compact transition: no organic curve divider and small paddings between the cards and the footer; this preserves the approved page ending.

- Keep affiliate and ambassador details on the dedicated programs route; the homepage growth section remains a single compact entry point.

- Keep the offer card's integrations in one full-width footer row below the two feature columns, with official brand logos instead of a favicon strip; this keeps a single line of logos and an edge-to-edge divider.
- Serve site images as real bundled files under `src/assets/` (imported by Vite), not `.asset.json` CDN pointers: the site is also deployed on Vercel, where Lovable's `/__l5e/...` asset paths do not exist and images break.
- Checkout links that vary by hostname are resolved client-side via `useCheckoutUrl()` in `src/lib/vupia-config.ts` (default in SSR/first render, swapped in useEffect) to avoid hydration mismatches; never read `window.location` during render.
- Keep the video-download showcase in an isolated decorative animation component using the shared reduced-motion-aware cycle hook; simulated clicks must not trigger real downloads or external requests.
- Render the marketplace integrations in a separate homepage section using the shared marketplace list and bundled logos; this avoids duplicating brand data across showcases.

- Drive all three onboarding mockups from one shared reduced-motion-aware decorative cycle; synchronized phases explain connection, configuration, and sending without real requests.
