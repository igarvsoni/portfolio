# Portfolio audit · 29 December 2026

Baseline 2b97a84 on main. Clean checkout, no repository AGENTS.md. Reviewed all 35 tracked paths including the React tree, styles, npm v3 lock, backend, Pages workflow and public assets. The existing authorized audio blob was reused from the local workspace. No remote writes.

- The Upper Lake illustration works across sizes. Canvas repaints gradients and reflection strips, caps at about 30 updates per second and has no night-to-day blend. Multiple competing hero selectors and overlapping 710, 749 and 940px rules make sizing brittle.
- Desktop project grid and tag rules are missing. The four repeated full-width articles lack demonstrations. Skills link entire categories to single examples. Education incorrectly says 2024–2028. Garv confirms expected graduation in 2029. Start year needs confirmation.
- Open navigation lacks focus transfer and restoration. Controls are small. No custom cursor. Keyboard users need explicit labels, reduced motion and reliable section offsets.
- No résumé, personal photos, public GBM-ProgNet material or evidence of the suggested awards or jobs in this checkout. Keep personal work separate from employment. Use public project history and synthetic data only.
- GitHub requests run immediately without caching. No clear rate-limit state. Pages builds the frontend under /portfolio/ with Node 22. The local contact endpoint accepts JSON on port 8080 and may log without sending mail.
- Dormant scroll hook, animation packages and Tailwind configuration. Baseline build passed (209.56 kB JS, 7.92 kB CSS). ESLint 9 failed without flat config. npm test missing.
- Local Playwright baseline in ../qa/before at 390, 768, 1366, 1440 and 1920, both themes. No viewport overflow or dead anchors sampled. The local development form is visible. 16 external links returned 200, LinkedIn returned 999 to automated access. No broken LinkedIn destination inferred.
