# Verification · 29 December 2026

Production build with GITHUB_PAGES=true and ESLint passed. Chromium ran all eight tests in 13.8 seconds. See [the suite](../frontend/tests/portfolio.spec.js). Run from frontend with npm test after a Pages build. Playwright requires its matching Chromium install. Node 26 emitted a Playwright loader deprecation warning. The project's workflow uses Node 22.

## Coverage

1. Anchors, initial layout, hero and CTA boundaries, canvas width, imagery and production contact links at 28 widths. No measured horizontal overflow. 320, 360, 375, 390, 412, 430, 709, 710, 711, 748, 749, 750, 768, 820, 899, 900, 939, 940, 941, 980, 981, 1024, 1280, 1366, 1440, 1536, 1920 and 2560 px. Includes 820 × 390 landscape.
2. All four demos, synthetic slice rendering and mask toggle, draft and event states, ASCII density, reserved seat handling, case expansion and related skills.
3. Mobile touch navigation, first Tab, Escape and focus restoration, section selection, sticky offset, dark theme and hash persistence on reload.
4. Static reduced-motion canvas, play/pause, theme, no audio preload and explicit playback.
5. Simulated GitHub responses, cached reload, normal motion and clipboard. Clipboard write was checked against a synthetic browser context.
6. Offline and 429 response fallback with saved dates. Injected network failures were expected for this test.
7. Axe WCAG A and AA tags in both themes with the four previews mounted. No violations reported after fixes. This is not a certification or a full screen-reader audit.
8. 640 × 400 CSS viewport at device scale 2 approximates a 1280 × 800 screen at 200% zoom. No overflow. Native desktop zoom and physical device testing remain unverified.

## Other checks

- Captured both themes at 390 × 844, 768 × 1024, 1366 × 768, 1440 × 900 and 1920 × 1080 before and after. Local images are in the sibling qa directory. Reduced motion was used for repeatable full-length captures. The development baseline includes the optional form. Production uses direct contact links.
- The local development site rendered after restarting Vite to clear the removed Axios dependency. Mocked form responses rejected an arbitrary HTTP 200 and accepted the backend's expected HTTP 202 payload without promising email delivery. No real email was sent. Spring Boot and SMTP were not integration tested.
- Baseline ESLint and test scripts needed repair. Early checks found a rotated frame protruding from its column, split slider labels and accessible-name mismatches. The test harness also needed correct reduced-motion context options, a matching theme selector and explicit waits for each lazy demo. Fixed and retested. No console errors in the successful production interaction pass.
- LinkedIn blocked automated access with HTTP 999. A human check of that destination is still useful. The hidden gallery and résumé controls await real assets. No Safari or Firefox device result is claimed.

## Photography follow-up

All nine tests passed in 13.7 seconds with three approved photos. The new test covers touch swipes, the enlarged view, keyboard navigation, closing and focus return. The original gallery limitation above applied to the initial redesign only.
