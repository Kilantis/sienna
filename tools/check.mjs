// Check layout, focus, keyboard resizing and navigation in the built demo.
// Screenshots go to tmp/look.
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const shots = join(root, "tmp/look");
mkdirSync(shots, { recursive: true });

const executablePath = process.env.SIENNA_CHROMIUM;

const server = spawn(
  process.execPath,
  [
    join(root, "node_modules/vite/bin/vite.js"),
    "preview",
    "--port",
    "4174",
    "--strictPort",
  ],
  {
    cwd: root,
    stdio: "inherit",
  },
);
const stop = () => server.kill("SIGTERM");
process.on("exit", stop);

let browser;
try {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  if (server.exitCode !== null || server.signalCode !== null) {
    throw new Error("Preview server exited before becoming ready");
  }

  browser = await chromium.launch({ executablePath });
  const failures = [];
  const check = (name, ok) => {
    if (!ok) failures.push(name);
    console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
  };

  // Sections start collapsed unless they hold the current page, so navigating
  // means opening the section first, exactly as a reader would.
  async function go(page, section, item) {
    const link = page.getByRole("link", { name: item });
    if ((await link.count()) === 0 || !(await link.first().isVisible())) {
      await page.getByRole("button", { name: section, exact: true }).click();
    }
    await link.first().click();
  }

  async function open(width, height) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto("http://localhost:4174/");
    return page;
  }

  {
    const page = await open(1440, 900);
    await page.screenshot({
      path: join(shots, "01-catalog-light.png"),
      fullPage: true,
    });

    await page.getByRole("button", { name: "Switch to dark mode" }).click();
    await page.screenshot({
      path: join(shots, "02-catalog-dark.png"),
      fullPage: true,
    });
    check(
      "dark theme applies",
      (await page.locator("html").getAttribute("data-theme")) === "dark",
    );
    await page.getByRole("button", { name: "Switch to light mode" }).click();

    await go(page, "Dashboard", "Runs");
    await page.screenshot({ path: join(shots, "03-runs.png"), fullPage: true });
    check("runs list rendered", (await page.locator(".ds-row").count()) === 10);

    await page
      .locator(".ds-row")
      .first()
      .click({ position: { x: 300, y: 20 } });
    check("preview opened", await page.locator(".ds-preview").isVisible());
    await page.screenshot({
      path: join(shots, "04-runs-preview.png"),
      fullPage: true,
    });

    const divider = page.getByRole("separator", { name: "Resize preview" });
    await divider.focus();
    const before = await divider.getAttribute("aria-valuenow");
    await page.keyboard.press("ArrowLeft");
    const after = await divider.getAttribute("aria-valuenow");
    check(
      "divider resizes from the keyboard",
      Number(after) === Number(before) + 16,
    );
    await page.getByRole("button", { name: "Close preview" }).click();

    const barBefore = await page.locator(".ds-app__actions").boundingBox();
    const listBefore = await page.locator(".ds-filter-bar").boundingBox();
    await page.locator('.ds-row input[type="checkbox"]').first().check();
    await page.getByText("1 selected", { exact: true }).waitFor();
    const barAfter = await page.locator(".ds-app__actions").boundingBox();
    const listAfter = await page.locator(".ds-filter-bar").boundingBox();
    check(
      "action bar keeps its height",
      Math.abs(barBefore.height - barAfter.height) < 1,
    );
    check("filters do not move", Math.abs(listBefore.y - listAfter.y) < 1);
    check("bulk actions shown", await page.getByText("1 selected").isVisible());
    await page.screenshot({
      path: join(shots, "05-runs-selection.png"),
      fullPage: true,
    });

    await page.getByRole("button", { name: "Clear selection" }).click();
    const trigger = page.getByRole("button", { name: "More actions" }).first();
    await trigger.click();
    const menu = page.getByRole("menu");
    const triggerBox = await trigger.boundingBox();
    const menuBox = await menu.boundingBox();
    check(
      "menu sits just under its trigger",
      Math.abs(menuBox.y - triggerBox.y - triggerBox.height - 2) <= 1,
    );
    check(
      "menu stays on screen",
      menuBox.x >= 0 && menuBox.x + menuBox.width <= 1440,
    );
    await page.keyboard.press("Escape");
    check("Escape closes the menu", (await page.getByRole("menu").count()) === 0);
    check(
      "focus returns to the trigger",
      await trigger.evaluate((el) => el === document.activeElement),
    );

    await trigger.press("ArrowDown");
    check(
      "keyboard focus moves to the first menu item",
      await menu.getByRole("menuitem").first().evaluate((el) => el === document.activeElement),
    );
    await page.keyboard.press("Escape");

    await go(page, "Configuration", "Users");
    await page.getByRole("button", { name: "Display" }).press("Enter");
    const display = page.getByRole("dialog", { name: "Display" });
    check(
      "keyboard focus moves to the first display control",
      await display.getByRole("button").first().evaluate((el) => el === document.activeElement),
    );
    await page.keyboard.press("Escape");
    await page.screenshot({ path: join(shots, "06-users.png"), fullPage: true });
    await page.getByRole("button", { name: /Role/ }).click();
    check(
      "sorted column is announced",
      (await page.locator('th[aria-sort="ascending"]').textContent()).includes(
        "Role",
      ),
    );

    await page.getByRole("button", { name: "More actions" }).first().click();
    await page.getByRole("menuitem", { name: "Edit access" }).click();
    check(
      "form panel opened",
      await page.locator("dialog.ds-form-panel").isVisible(),
    );
    const panel = await page.locator(".ds-form-panel__frame").boundingBox();
    check("panel sits against the right edge", panel.x + panel.width > 1430);
    await page.screenshot({ path: join(shots, "07-users-panel.png") });

    await page.getByRole("combobox").first().focus();
    await page.keyboard.press("ArrowDown");
    check("picker list opened", await page.getByRole("listbox").isVisible());
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    check(
      "unsaved changes reported",
      await page.getByText("Unsaved changes").isVisible(),
    );

    await page.keyboard.press("Escape");
    check(
      "guard held the panel open",
      await page.locator("dialog.ds-form-panel").isVisible(),
    );
    check(
      "discard question asked",
      await page.getByText("Discard changes?").isVisible(),
    );
    await page.screenshot({ path: join(shots, "08-users-guard.png") });
    await page
      .locator(".ds-dialog__foot")
      .getByRole("button", { name: "Keep editing" })
      .click();
    await page.close();
  }

  {
    const page = await open(390, 780);
    await page.screenshot({
      path: join(shots, "09-mobile-catalog.png"),
      fullPage: true,
    });
    check(
      "no sidebar on mobile",
      (await page.locator(".ds-app__sidebar").count()) === 0,
    );

    await page.getByRole("button", { name: "Open navigation" }).click();
    check(
      "off-canvas menu opened",
      await page.getByRole("dialog", { name: "Navigation" }).isVisible(),
    );
    await page.screenshot({ path: join(shots, "10-mobile-navigation.png") });
    await go(page, "Configuration", "Users");
    check(
      "navigating closes the menu",
      (await page.getByRole("dialog", { name: "Navigation" }).count()) === 0,
    );
    await page.screenshot({
      path: join(shots, "11-mobile-users.png"),
      fullPage: true,
    });

    await page.getByRole("button", { name: "More actions" }).first().click();
    await page.getByRole("menuitem", { name: "Edit access" }).click();
    const frame = await page.locator(".ds-form-panel__frame").boundingBox();
    check("form fills the screen on mobile", frame.width >= 380);
    check(
      "mobile shows a Back control",
      await page.getByRole("button", { name: "Back" }).isVisible(),
    );
    await page.screenshot({ path: join(shots, "12-mobile-form.png") });
    await page.close();
  }

  {
    const page = await open(1440, 900);
    await page.getByRole("button", { name: "Collapse navigation" }).click();
    const section = page.getByRole("button", { name: "Dashboard", exact: true });
    await section.hover();
    const triggerBox = await section.boundingBox();
    const flyout = page.getByRole("group", { name: "Dashboard", exact: true });
    const flyoutBox = await flyout.boundingBox();
    // Cross the gap slowly: a single mouse move can skip a broken hover region.
    await page.mouse.move(triggerBox.x + triggerBox.width - 1, triggerBox.y + triggerBox.height / 2);
    await page.mouse.move(flyoutBox.x + 2, triggerBox.y + triggerBox.height / 2, { steps: 12 });
    check("compact navigation stays open while crossing to its links", await flyout.isVisible());
    await page.close();
  }

  {
    const page = await open(820, 800);
    await go(page, "Dashboard", "Runs");
    await page
      .locator(".ds-row")
      .first()
      .click({ position: { x: 200, y: 20 } });
    check(
      "no preview when the list would be too narrow",
      (await page.locator(".ds-preview").count()) === 0,
    );
    await page.screenshot({
      path: join(shots, "13-intermediate.png"),
      fullPage: true,
    });
    await page.close();
  }

  if (failures.length > 0) {
    console.error(`\n${failures.length} check(s) failed: ${failures.join(", ")}`);
    process.exitCode = 1;
  } else {
    console.log("\nall interaction checks passed");
  }
} finally {
  try {
    await browser?.close();
  } finally {
    stop();
    process.removeListener("exit", stop);
  }
}
