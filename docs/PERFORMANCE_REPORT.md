# Performance report · 29 December 2026

Lighthouse 12.8.2, mobile simulated throttling, Chromium, production preview at http://127.0.0.1:4173/portfolio/. These are local lab results. Site hosting and real devices can change them.

| Metric | First redesign pass | Final build |
| --- | ---: | ---: |
| Performance | 92 | 95 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| First contentful paint | 2.5 s | 2.11 s |
| Largest contentful paint | 2.7 s | 2.41 s |
| Cumulative layout shift | 0 | 0.00001 |
| Total blocking time | 110 ms | 110 ms |

INP requires interaction data. This audit provides no field INP or production Core Web Vitals. No Lighthouse baseline was measured on the original checkout.

## Costs and decisions

- Original JS was 209.56 kB (67.05 kB gzip). The new site adds interactive features. Initial JS is 336.99 kB (118.64 kB gzip), CSS 18.19 kB (5.76 kB gzip). ScrollTrigger loads separately at 45.10 kB (18.70 kB gzip). Four lazy demo chunks are about 1–2 kB each before compression.
- The primary display font is preloaded. The font family assets are served locally. The MRI atlas is about 325 KiB and requested near the project. Audio uses preload none and was absent before pressing play.
- The first redesign pass loaded animation dependencies together. Deferring scroll effects, preloading the display face and keeping some intro text visible during the entrance reduced the critical load in these runs.
- In a separate 1366 × 768 headless Chromium sample, 75 frames with water drawing spanned 1.233 s from first to last, roughly 60 frames/s. The instrumented reflection drawImage calls took about 8.6 ms in aggregate for 9,225 calls. This measures CPU submission only, excluding GPU work. It does not guarantee 60 fps on phones.
- The city buffer and water gradient are reused. Lower-detail mode widens reflection strips, caps pixel density and reduces animation frequency. Hidden scenes stop scheduling frames. The activity feed is deferred with 15 minutes of session caching.

## Repeat

Start the production preview per README. Run `npx lighthouse@12.8.2 http://127.0.0.1:4173/portfolio/ --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=../lighthouse.json` with Chrome available. The local QA directory beside the checkout holds the original JSON reports.
