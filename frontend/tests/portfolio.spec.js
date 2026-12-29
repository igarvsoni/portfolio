import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const errors = new WeakMap();
test.beforeEach(async ({ page }) => {
  const issues = [];
  errors.set(page, issues);
  page.on("pageerror", (err) => issues.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") issues.push(msg.text());
  });
  page.on("response", (r) => {
    if (!r.ok() && r.url().includes("127.0.0.1")) issues.push(r.url());
  });
});
test.afterEach(async ({ page }) => expect(errors.get(page)).toEqual([]));
const widths = [
  320, 360, 375, 390, 412, 430, 709, 710, 711, 748, 749, 750, 768, 820, 899,
  900, 939, 940, 941, 980, 981, 1024, 1280, 1366, 1440, 1536, 1920, 2560,
];
async function open(page) {
  await page.goto("./");
  await expect(page.locator("h1")).toHaveText("Garv Soni");
  await page.evaluate(() => document.fonts.ready);
}
async function loadDemos(page) {
  for (const stage of await page.locator(".stage").all()) {
    await stage.scrollIntoViewIfNeeded();
    await expect(stage.locator(".panel")).toBeVisible();
  }
}
async function visit(page, id) {
  await page
    .locator(id)
    .evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
}
test("sizes, anchors, assets, landscape and contact", async ({ page }) => {
  await open(page);
  await loadDemos(page);
  await visit(page, "#about");
  await expect(page.locator(".panel")).toHaveCount(4);
  await expect
    .poll(() =>
      page
        .locator(".photo-print img")
        .first()
        .evaluate((el) => el.naturalWidth),
    )
    .toBeGreaterThan(0);
  expect(
    await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href^="#"]'))
        .filter((a) => !document.getElementById(a.hash.slice(1)))
        .map((a) => a.hash),
    ),
  ).toEqual([]);
  await expect(page.locator('a[href^="mailto:"]')).toHaveAttribute(
    "href",
    "mailto:garvsoni.soni13071@gmail.com",
  );
  await expect(page.locator("form")).toHaveCount(0);
  await visit(page, "#home");
  const failures = [];
  for (const width of widths) {
    const height =
      width === 820
        ? 390
        : width === 768
          ? 1024
          : width < 600
            ? 844
            : width >= 1920
              ? 1080
              : 768;
    await page.setViewportSize({ width, height });
    await page.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
    );
    const bad = await page.evaluate(() => {
      const nodes = Array.from(
        document.querySelectorAll(
          ".bar,.actions,.work,.panel,.seats,.stage,h1,h2,h3,.repo,.skill-group,.viewer-controls,main,.wrap,.scene-caption,body",
        ),
      );
      const over = nodes
        .filter((n) => n.scrollWidth > n.clientWidth + 2)
        .map((n) => n.className || n.tagName);
      const rect = (q) => document.querySelector(q).getBoundingClientRect();
      if (rect(".intro .actions").bottom > rect(".scene-caption").top)
        over.push("CTA collision");
      if (rect("h1").top < rect("header").bottom) over.push("name collision");
      if (Math.abs(rect("#home canvas").width - innerWidth) > 1)
        over.push(["canvas", rect("#home canvas").width, innerWidth]);
      return over;
    });
    if (bad.length) failures.push({ width, bad });
  }
  expect(failures).toEqual([]);
});
test("all previews, case studies and skill links", async ({ page }) => {
  await open(page);
  await visit(page, "#InboxPilot");
  for (const text of [
    "Find meeting details",
    "Draft a reply",
    "Add demo event",
  ])
    await page.getByText(text, { exact: true }).click();
  await expect(page.locator(".result")).toContainText("Demo event added");
  await page.getByText("Restart preview").click();
  await visit(page, "#NeuroSlice-MRI");
  const scan = () =>
    page.locator(".scan canvas").evaluate((c) => c.toDataURL());
  await expect.poll(async () => (await scan()).length).toBeGreaterThan(10000);
  const before = await scan();
  await page.getByText("Mask on").click();
  await expect.poll(scan).not.toEqual(before);
  await page.getByLabel("Slice", { exact: true }).press("ArrowRight");
  await page.getByLabel("T1ce and FLAIR comparison").press("Home");
  await expect(page.locator(".viewer")).toContainText("Axial · 88");
  await visit(page, "#ascii-camera");
  await page.getByText("Original", { exact: true }).click();
  await page.getByLabel("Density").press("ArrowRight");
  await expect(page.locator(".orb pre")).toHaveCSS("opacity", "1");
  await expect(
    page.getByLabel("Seat 1, occupied", { exact: true }),
  ).toBeDisabled();
  await page.getByLabel("Seat 2", { exact: true }).click();
  await page.getByText("Confirm seat").click();
  await expect(page.locator(".ticket")).toContainText("Demo booked · A2");
  await page.getByText("Reset", { exact: true }).click();
  for (const summary of await page.locator(".copy summary").all()) {
    await summary.click();
    await expect(summary.locator("..").locator("a")).toBeVisible();
    await summary.press("Enter");
  }
  await page.getByRole("button", { name: "NumPy", exact: true }).click();
  await expect(page.locator(".example a")).toHaveAttribute(
    "href",
    "#NeuroSlice-MRI",
  );
});
test("keyboard mobile navigation, persistence and touch", async ({
  browser,
}) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    reducedMotion: "reduce",
    baseURL: "http://127.0.0.1:4173/portfolio/",
  });
  await open(page);
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  const menu = page.locator(".menu");
  await menu.tap();
  await expect(page.locator("dialog[open] button")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.tap();
  await page.locator("#drawer").getByText("Skills").tap();
  await expect(page.locator("#drawer")).not.toBeVisible();
  await expect(page.locator('.bar a[href="#skills"]')).toHaveAttribute(
    "aria-current",
    "location",
  );
  expect(
    await page
      .locator("#skills h2")
      .evaluate((n) => n.getBoundingClientRect().top),
  ).toBeGreaterThan(66);
  await page.locator(".mode").tap();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page).toHaveURL(/#skills$/);
  await page.close();
});
test("pause, theme and explicit audio", async ({ page }) => {
  let audio = 0;
  page.on("request", (r) => {
    if (r.url().includes(".mp3")) audio++;
  });
  await open(page);
  const lake = page.locator("#home canvas");
  const image = () => lake.evaluate((c) => c.toDataURL("image/jpeg"));
  await expect(page.locator("#home .motion")).toContainText("Play motion");
  const still = await image();
  await page.mouse.move(900, 550);
  expect(await image()).toEqual(still);
  await page.locator("#home .motion").click();
  await expect.poll(image).not.toEqual(still);
  await page.locator("#home .motion").click();
  await page.locator(".mode").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(audio).toBe(0);
  await page.locator(".sound button").click();
  await expect
    .poll(() => page.locator("audio").evaluate((a) => a.currentTime))
    .toBeGreaterThan(0);
  await page.locator(".sound button").click();
  expect(await page.locator("audio").evaluate((a) => a.paused)).toBeTruthy();
});
test("normal motion, GitHub cache and clipboard", async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  let calls = 0;
  await page.route("https://api.github.com/**", (r) => {
    calls++;
    return r.fulfill({
      json: [
        "InboxPilot",
        "NeuroSlice-MRI",
        "ascii-camera",
        "ticketBooking",
      ].map((name) => ({ name, pushed_at: "2026-01-01T00:00:00Z" })),
    });
  });
  await open(page);
  await expect(page.locator("#home .motion")).toContainText("Pause motion");
  await visit(page, "#activity");
  await expect(page.locator("#activity p")).toContainText("Latest pushes");
  await page.reload();
  await visit(page, "#activity");
  await expect(page.locator("#activity p")).toContainText("Latest pushes");
  expect(calls).toBe(1);
  await visit(page, "#contact");
  await page.getByText("Copy email", { exact: true }).click();
  await expect(page.locator(".feedback")).toContainText("copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "garvsoni.soni13071@gmail.com",
  );
});
test("offline and rate limit messages", async ({ page }) => {
  for (const mode of ["offline", "limited"]) {
    await page.route("https://api.github.com/**", (r) =>
      mode === "offline" ? r.abort() : r.fulfill({ status: 429 }),
    );
    await open(page);
    await visit(page, "#activity");
    await expect(page.locator("#activity p")).toContainText(
      mode === "offline" ? "unavailable" : "limited",
    );
    await expect(page.locator(".repo")).toHaveCount(4);
  }
  // Chromium logs simulated network failures independently of the app.
  errors.set(
    page,
    errors.get(page).filter((x) => !x.includes("Failed to load resource")),
  );
});
test("axe in both themes", async ({ page }) => {
  await open(page);
  await loadDemos(page);
  await visit(page, "#contact");
  for (const mode of ["light", "dark"]) {
    if (mode === "dark") await page.locator(".mode").click();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect
      .soft(
        results.violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
      )
      .toEqual([]);
  }
});
test("reflow at 2x and graphics in a narrow viewport", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 640, height: 400 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
    baseURL: "http://127.0.0.1:4173/portfolio/",
  });
  await open(page);
  await loadDemos(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    640,
  );
  await expect(page.locator(".menu")).toBeVisible();
  await visit(page, "#projects");
  await page.locator(".mail button").click();
  await expect(page.locator(".result")).toContainText("Meeting found");
  await page.close();
});

test("photo swipe, lightbox, keyboard and wraparound", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);
  await visit(page, "#photography");
  const gallery = page.locator(".photo-print");
  const trigger = gallery.locator(".photo-view");
  await expect(gallery.locator("img")).toHaveCount(3);
  await expect(gallery.getByRole("status")).toContainText("Valley lights");
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  async function swipe(target) {
    const box = await target.boundingBox();
    for (const [type, pct] of [
      ["touchStart", 0.8],
      ["touchMove", 0.5],
      ["touchMove", 0.2],
      ["touchEnd", 0],
    ]) {
      await cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: pct
          ? [{ x: box.x + box.width * pct, y: box.y + box.height * 0.45 }]
          : [],
      });
    }
  }
  await swipe(trigger);
  await expect(gallery.getByRole("status")).toContainText(
    "Temple by the river",
  );
  const dialog = page.locator(".photo-dialog");
  await expect(dialog).not.toBeVisible();
  await trigger.click();
  await expect(dialog).toBeVisible();
  await swipe(dialog.locator(".photo-view"));
  await expect(dialog.getByRole("status")).toContainText("The last light");
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("status")).toContainText("Valley lights");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await gallery.getByLabel("Previous photo").click();
  await expect(gallery.getByRole("status")).toContainText("The last light");
  await expect
    .poll(() =>
      gallery
        .locator("img")
        .evaluateAll((imgs) => imgs.every((i) => i.naturalWidth > 0)),
    )
    .toBe(true);
});

test("each gallery frame matches its photo on mobile and desktop", async ({
  page,
}) => {
  await open(page);
  for (const [width, height] of [
    [390, 844],
    [820, 390],
    [1366, 768],
  ]) {
    await page.setViewportSize({ width, height });
    await visit(page, "#photography");
    for (const selector of [".photo-print", ".photo-dialog"]) {
      const box = page.locator(selector);
      if (selector === ".photo-dialog")
        await page.locator(".photo-print .photo-view").click();
      for (let i = 0; i < 3; i++) {
        await expect
          .poll(() =>
            box.locator('img[aria-hidden="false"]').evaluate((img) => {
              const frame = img.closest(".photo-view").getBoundingClientRect();
              return img.naturalWidth
                ? Math.abs(
                    frame.width -
                      (frame.height * img.naturalWidth) / img.naturalHeight,
                  )
                : Infinity;
            }),
          )
          .toBeLessThan(1);
        await box.getByLabel("Next photo").click();
      }
      if (selector === ".photo-dialog") await page.keyboard.press("Escape");
    }
  }
});

test("Codolio profile is consistent across activity, contact and metadata", async ({
  page,
}) => {
  await open(page);
  const url = "https://codolio.com/profile/Garvvv";
  for (const id of ["#activity", "#contact"]) {
    await visit(page, id);
    const link = page.locator(id).getByRole("link", { name: /Codolio/ });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", url);
  }
  const data = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(data).sameAs).toContain(url);
});
