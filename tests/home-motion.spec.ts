import { expect, test } from "@playwright/test";
for (const width of [390, 1440]) {
  test(`homepage motion and contact journey at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const payrollMediaRequests: string[] = [];
    page.on("request", (request) => {
      if (/payroll-(demo|client-files|employee-home|focus|wide)/.test(request.url())) {
        payrollMediaRequests.push(request.url());
      }
    });
    await page.goto('/');
    await expect(page.locator("video")).toHaveCount(0);
    await expect(page.locator('img[src*="payroll-client-summary"], img[src*="payroll-employee-app-masked"]')).toHaveCount(0);
    const payroll = page.getByRole("article").filter({
      has: page.getByRole("heading", { name: "Cornerstone Payroll", exact: true }),
    });
    const logo = payroll.getByRole("img", { name: "Cornerstone Payroll logo" });
    await logo.scrollIntoViewIfNeeded();
    await expect(logo).toHaveAttribute("src", "/images/cornerstone-payroll-cp.svg");
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    await payroll.getByRole("link", { name: "Read case study" }).click();
    await expect(page).toHaveURL(/\/work\/cornerstone-payroll\/$/);
    await page.getByRole("link", { name: "Talk about payroll" }).first().press("Enter");
    await expect(page).toHaveURL(/\/\?topic=payroll#contact$/);
    await expect(page.getByRole("button", { name: "Business Software", exact: true })).toHaveAttribute("aria-pressed", "true");
    for (const id of ["projects", "services", "process", "about", "contact"]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    await expect(
      page.getByRole("link", { name: /Email us hello@shimizu-technology\.com/ }),
    ).toHaveAttribute("href", /^mailto:hello@shimizu-technology\.com/);
    await expect(page.getByRole("link", { name: /Call us/ })).toHaveAttribute(
      "href",
      "tel:+16714830219",
    );
    expect(errors).toEqual([]);
    expect(payrollMediaRequests).toEqual([]);
  });
}
test("remaining homepage motion responds to preference changes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto('/');
  const transforms = () => page.evaluate(() =>
    [".motion-process-line", ".motion-portrait img"].map(
      selector => document.querySelector<HTMLElement>(selector)?.style.transform ?? "",
    ));
  await expect.poll(transforms).toEqual(["", ""]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(transforms).not.toContain("");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(transforms).toEqual(["", ""]);
  await page.locator("#about").scrollIntoViewIfNeeded();
  await expect.poll(transforms).toEqual(["", ""]);
});

test(`phone About keyboard focus`, async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole("button", { name: "Toggle menu" }).click();
  const about = page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "About", exact: true });
  await about.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#about h2")).toBeFocused();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
  await expect.poll(() => page.locator("body").evaluate(el => el.style.overflow)).not.toBe("hidden");
});

for (const width of [320, 375, 390, 430]) {
  test(`homepage has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    for (const selector of [
      "#projects",
      ".motion-statement",
      "#services",
      "#process",
      "#about",
      "#contact",
    ]) {
      await page.locator(selector).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `horizontal overflow at ${width}px near ${selector}`,
      ).toBe(true);
    }
  });
}
