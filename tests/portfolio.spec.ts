import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../content/projects";
import { profile } from "../lib/portfolio";

test("About and Contact link to both public PDFs", async ({ page, request }) => {
  await page.goto("/");
  for (const label of ["Resume", "CV"]) {
    const path = `/Min-Maw-Oo-${label}.pdf`;
    for (const section of ["#about", "#contact"]) {
      const link = page.locator(section).getByRole("link", { name: `${label} PDF` });
      await expect(link).toHaveAttribute("href", path);
      await expect(link).toHaveAttribute("target", "_blank");
    }
    const pdf = await request.get(path);
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
});

test("links, contact and keyboard-accessible stack", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.name);
  await expect(page.getByRole("link", { name: "GitHub" }).first()).toHaveAttribute(
    "href",
    profile.github,
  );
  await expect(page.getByRole("link", { name: "Email me" })).toHaveAttribute(
    "href",
    "mailto:" + profile.email,
  );
  await page.getByRole("link", { name: "Stack", exact: true }).click();
  for (const [label, slug] of [
    ["Frontend", "cash-flow-copilot"],
    ["Database", "lost-and-found"],
    ["Backend", "studypilot"],
  ]) {
    await page.locator("#stack").getByRole("button", { name: new RegExp(label) }).press("Enter");
    await expect(page.locator("#layer-info a")).toHaveAttribute("href", "/projects/" + slug);
  }
  await page
    .locator(".layer-illustration g")
    .first()
    .click({ position: { x: 170, y: 127 } });
  await expect(page.locator("#layer-info h3")).toHaveText("Infrastructure");
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByText("Email copied")).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toEqual(profile.email);
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("practices sync diagram, keyboard choices and mobile navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Practices" }).click();
  const orbit = page.locator(".practice-orbit");
  const list = page.locator(".practice-list");
  await orbit.getByRole("button", { name: "Testing" }).click();
  await expect(list.getByText(/I test individual/)).toBeVisible();
  await list.getByRole("button", { name: "Deployment & CI" }).press("Enter");
  await expect(orbit.getByRole("button", { name: "Deployment & CI" })).toHaveAttribute("aria-pressed", "true");
  for (const tool of ["Vercel", "Render"]) {
    await expect(list.getByText(tool, { exact: true })).toBeVisible();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "Practices" }).click();
  await list.getByRole("button", { name: "Database engineering" }).click();
  await expect(list.getByText("Supabase", { exact: true })).toBeVisible();
  await expect(list.locator('[aria-expanded="true"]')).toHaveCount(1);
});

test("wrong answer, retry, inspect both payloads and reset", async ({ page }) => {
  await page.goto("/#playground");
  const submit = page.getByRole("button", { name: "Submit answer" });
  await expect(submit).toBeDisabled();
  await page.getByLabel("INNER JOIN", { exact: true }).check();
  await submit.click();
  const trace = page.locator(".trace pre");
  await expect(trace).toContainText('"needs_review": true');
  await page.getByRole("button", { name: "Retry concept" }).click();
  await page.getByLabel("LEFT JOIN submissions").check();
  await submit.click();
  await expect(trace).toContainText('"needs_review": false');
  await expect(page.locator(".history button")).toHaveCount(2);
  await page.locator(".history button").first().click();
  await expect(trace).toContainText('"quiz_id": 41');
  await page.getByRole("button", { name: "request", exact: true }).click();
  await expect(trace).toContainText('"selected_choice_index": 0');
  await page.getByRole("button", { name: "Start over" }).click();
  await expect(page.locator(".history button")).toHaveCount(0);
  await expect(submit).toBeDisabled();
});

test("all published projects are navigable, accessible and in the sitemap", async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const [i, project] of projects.entries()) {
    await page.goto("/");
    await page.getByRole("link", { name: "View " + project.name + " case study" }).click();
    await expect(page).toHaveURL(/\/projects\//);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.name);
    await expect(page).toHaveTitle(new RegExp("Min Maw Oo"));
    await expect(page.locator(".architecture li")).toHaveCount(project.flow.length);
    if (project.repo)
      await expect(page.getByRole("link", { name: "Repository" })).toHaveAttribute(
        "href",
        project.repo,
      );
    await expect(page.locator("footer a")).toHaveAttribute(
      "href",
      "/projects/" + projects[(i + 1) % projects.length].slug,
    );
    expect(sitemap).toContain("/projects/" + project.slug);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
  }
});

test("responsive layout, reduced motion, mobile menu and accessibility", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCount(0);
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width === 768 ? 1024 : 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    if (width === 390 || width === 1440) {
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const open = page.getByRole("button", { name: "Open navigation" });
  await open.click();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await expect(page.locator("#primary")).toBeInViewport({ ratio: 1 });
  await page.getByRole("link", { name: "Playground" }).click();
  await expect(open).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#playground/);
  await expect(page.locator("#playground h2")).toBeInViewport();
});

test("mobile menu stays compact, aligned to its toggle and dismissible", async ({ page }) => {
  await page.goto("/");
  const menu = page.locator("#primary");
  const toggle = page.locator(".menu-toggle");
  for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [740, 320]]) {
    await page.setViewportSize({ width, height });
    await toggle.click();
    await expect(menu).toBeInViewport({ ratio: 1 });
    const panel = (await menu.boundingBox())!;
    const button = (await toggle.boundingBox())!;
    expect(panel.width).toBeLessThanOrEqual(height < 365 ? 330 : 210);
    expect(panel.x + panel.width).toBeCloseTo(button.x + button.width, 0);
    for (const link of await menu.getByRole("link").all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    await page.mouse.click(20, 200);
    await expect(menu).toBeHidden();
  }
});

test("navigation eases to the chosen section and keeps it highlighted", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".nav-glass")).toHaveCSS("--pill-width", /[1-9][0-9]*px/);
  for (const id of ["about", "home", "practices", "projects", "practices", "playground"]) {
    const link = page.locator('#primary a[href="#' + id + '"]');
    const section = page.locator("#" + id);
    // Observe inside the browser so a short transition can't finish between polls.
    const samples = await section.evaluateHandle((node) => {
      const from = scrollY;
      const current: string[] = [];
      const record = () => {
        const distance = node.getBoundingClientRect().top - 16;
        if (Math.abs(scrollY - from) > 20 && Math.abs(distance) > 40) {
          current.push(document.querySelector("#primary [aria-current]")?.getAttribute("href") ?? "");
        }
      };
      window.addEventListener("scroll", record);
      return () => {
        window.removeEventListener("scroll", record);
        return current;
      };
    });
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "location");
    await expect.poll(() => section.evaluate((node) =>
      Math.abs(node.getBoundingClientRect().top - (node.id === "home" ? 0 : 16)),
    )).toBeLessThan(2);
    const highlighted = await samples.evaluate((stop) => stop());
    expect([...new Set(highlighted)]).toEqual(["#" + id]);
    await samples.dispose();
    await expect(link).toHaveAttribute("aria-current", "location");
  }
  await expect(page).toHaveURL(/#playground/);
});

test("Practices reveals the diagram and list with wheel scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const section = page.locator("#practices");
  const last = section.locator(".practice-item").last();
  await expect(last).toHaveCSS("opacity", "0.15");
  const step = page.viewportSize()!.height / 2;
  await page.mouse.wheel(0, await section.evaluate(el => el.getBoundingClientRect().top) - step);
  await expect.poll(() => section.locator(".section-light").evaluate(el =>
    Number(getComputedStyle(el).opacity))).toBeGreaterThan(0.5);
  await expect(section.locator(".practice-orbit")).not.toHaveCSS("transform", "none");
  await page.mouse.wheel(0, step);
  await expect(last).toHaveCSS("opacity", "1");
  await expect(page.locator("#primary [aria-current]")).toHaveText("Practices");
  await page.mouse.wheel(0, -step);
  await expect(last).toHaveCSS("opacity", "0.15");
});

test("manual scrolling replays section transitions in both directions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const light = page.locator("#about .section-light");
  const portrait = page.locator("#about .portrait");
  const opacity = (target: typeof light) =>
    target.evaluate((el) => Number(getComputedStyle(el).opacity));
  await expect(portrait).toHaveCSS("opacity", "0");
  const step = Math.round(page.viewportSize()!.height * 0.45);
  await page.mouse.wheel(0, step);
  await expect.poll(() => opacity(light)).toBeGreaterThan(0.7);
  await expect.poll(() => opacity(portrait)).toBeGreaterThan(0.4);
  await page.mouse.wheel(0, step);
  await expect(light).toHaveCSS("opacity", "0");
  await expect(portrait).toHaveCSS("opacity", "1");
  await page.mouse.wheel(0, -step);
  await expect.poll(() => opacity(light)).toBeGreaterThan(0.7);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(light).toHaveCSS("opacity", "0");
  await expect(portrait).toHaveCSS("transform", "none");
  await expect(page.locator("#playground .lab")).toHaveCSS("opacity", "1");
});

test("the monogram moves, pauses and resumes", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const canvas = page.locator("#home canvas.ready");
  await expect(canvas).toBeVisible();
  const frame = () => canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
  const initial = await frame();
  await page.mouse.move(1190, 450);
  await expect.poll(async () => (await frame()) !== initial).toBe(true);
  await page.getByRole("button", { name: "Pause motion" }).click();
  const play = page.getByRole("button", { name: "Play motion" });
  await expect(play).toBeVisible();
  const still = await frame();
  await page.mouse.move(80, 200, { steps: 10 });
  expect((await frame()) === still).toBe(true);
  await play.click();
  await expect.poll(async () => (await frame()) !== still).toBe(true);
  expect(errors).toEqual([]);
});

test("Contact unfolds on scroll and reverses on the way back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const ridge = page.locator("#contact .near");
  await expect(ridge).toHaveCSS("opacity", "0");
  const top = await page.locator("#contact").evaluate(el => el.getBoundingClientRect().top);
  await page.mouse.wheel(0, top);
  await expect(ridge).toHaveCSS("opacity", "1");
  await expect(page.locator("#contact .moon")).toHaveCSS("opacity", "1");
  await expect(page.getByRole("link", { name: "Back to top" })).toBeInViewport();
  await page.mouse.wheel(0, -page.viewportSize()!.height);
  await expect(ridge).toHaveCSS("opacity", "0");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(ridge).toHaveCSS("transform", "none");
});

test("a static monogram keeps the introduction usable without canvas", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/");
  await expect(page.locator("#home .poster")).toBeVisible();
  await expect(page.locator("#home .poster")).toHaveCSS("background-image", /monogram.webp/);
  await page.getByRole("link", { name: "View my work" }).click();
  await expect(page.locator("#projects h2")).toBeInViewport();
});
