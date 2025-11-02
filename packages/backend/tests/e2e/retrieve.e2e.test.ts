import { describe, it, beforeAll, afterAll, expect } from "vitest";
import { Builder, By, Key, until, WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";

const BASE_URL = "http://localhost:3000";
const PATH = "/retrieve/retrieve-page";
let driver: WebDriver;

async function findByText(tag: string, text: string) {
  const xp = `//${tag}[contains(normalize-space(.), ${JSON.stringify(text)})]`;
  return driver.wait(until.elementLocated(By.xpath(xp)), 30_000);
}

async function safeClickByText(tag: string, text: string) {
  const el = await findByText(tag, text);

  await driver.wait(until.elementIsVisible(el), 10_000);
  await driver.wait(until.elementIsEnabled(el), 10_000);

  await driver.actions({ async: true }).move({ origin: el }).click().perform();

  try {
    await driver.wait(until.stalenessOf(el), 5_000);
  } catch {}
}

async function waitForRowsOrEmpty(maxMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < maxMs) {
    const rows = await driver.findElements(By.css("table tbody tr"));
    if (rows.length > 0) return rows;

    const empty = await driver.findElements(
      By.xpath(
        "//p[contains(@class,'status-msg') and contains(., 'No data found.')]"
      )
    );
    if (empty.length > 0) return [];

    await driver.sleep(300);
  }
  throw new Error("Timed out waiting for rows or empty state");
}

async function getColumnTexts(colIndexZeroBased: number) {
  const tds = await driver.findElements(
    By.css(`table tbody tr td:nth-child(${colIndexZeroBased + 1})`)
  );
  const texts: string[] = [];
  for (const td of tds) texts.push((await td.getText()).trim());
  return texts;
}

describe("Retrieve page (E2E, Selenium)", () => {
  beforeAll(async () => {
    const options = new chrome.Options().addArguments(
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--window-size=1280,800"
    );

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();

    await driver.get("about:blank");
    console.info("Selenium started - BASE_URL:", BASE_URL);

    try {
      const resp = await fetch("http://localhost:7071/api/store-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          blobName: `user-e2e-${Date.now()}`,
          data: {
            name: "Woody X",
            date_of_birth: "1995-12-01",
            sex: "Male",
            address: "123 Test St",
            phone_number: 7781121234,
            timestamp: new Date().toISOString(),
          },
        }),
      });
      console.info(resp.ok ? "[E2E] seed OK" : "[E2E] seed failed");
    } catch (e) {
      console.warn("[E2E] seed error:", e);
    }
  }, 60_000);

  afterAll(async () => {
    if (driver) await driver.quit();
  }, 30_000);

  it("loads /retrieve and sees the H1", async () => {
    await driver.get(`${BASE_URL}${PATH}`);
    const h1 = await driver.wait(until.elementLocated(By.css("h1")), 30_000);
    expect((await h1.getText()).trim()).toBe("Retrieve & Display");
  }, 60_000);

  it("clicks 'Load All' and sees table or empty state", async () => {
    await driver.get(`${BASE_URL}${PATH}`);

    await safeClickByText("button", "Load All");

    const rows = await waitForRowsOrEmpty();
    expect(Array.isArray(rows)).toBe(true);
  }, 60_000);

  it("filters by name via search bar (Woody)", async () => {
    await driver.get(`${BASE_URL}${PATH}`);

    const input = await driver.wait(
      until.elementLocated(
        By.css('input[placeholder="Search by name (optional)"]')
      ),
      30_000
    );

    await input.clear();
    await input.sendKeys("Woody");

    await safeClickByText("button", "Search");

    await waitForRowsOrEmpty();
    const names = await getColumnTexts(0);

    for (const nm of names) {
      expect(nm.toLowerCase()).toContain("woody");
    }
  }, 60_000);

  it("shows 'No data found.' when search has no match", async () => {
    await driver.get(`${BASE_URL}${PATH}`);

    const input = await driver.wait(
      until.elementLocated(
        By.css('input[placeholder="Search by name (optional)"]')
      ),
      30_000
    );

    await input.clear();
    await input.sendKeys("this-name-should-not-exist-xyz");

    await safeClickByText("button", "Search");

    const emptyMsg = await driver.wait(
      until.elementLocated(
        By.xpath(
          "//p[contains(@class,'status-msg') and contains(., 'No data found.')]"
        )
      ),
      30_000
    );

    expect((await emptyMsg.getText()).trim()).toContain("No data found.");
  }, 60_000);
});
