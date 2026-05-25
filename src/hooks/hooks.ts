import { After, Before, Status, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, Browser, BrowserContext, Page } from "@playwright/test";
import { mkdir, readFile, rename, rm } from "fs/promises";
import path from "path";
import util from "util";

let browser: Browser;
let context: BrowserContext;
let page: Page;
const originalConsoleLog = console.log.bind(console);
let stdoutBuffer: string[] = [];

console.log = (...args: unknown[]) => {
  stdoutBuffer.push(util.format(...args));
  originalConsoleLog(...args);
};

setDefaultTimeout(60000);

const screenshotsDir = path.join(process.cwd(), "screenshots");
const tracesDir = path.join(process.cwd(), "traces");
const videosDir = path.join(process.cwd(), "videos");

function sanitizeFileName(fileName: string): string {
  return fileName
    .replace(/[^a-z0-9-_]+/gi, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

Before(function () {
  stdoutBuffer = [];
});

Before({ tags: "@ui" }, async function () {
  await mkdir(videosDir, { recursive: true });

  browser = await chromium.launch({
    headless: process.env.HEADLESS !== "false",
  });

  context = await browser.newContext({
    recordVideo: {
      dir: videosDir,
      size: {
        width: 1280,
        height: 720,
      },
    },
  });
  context.setDefaultTimeout(10000);
  context.setDefaultNavigationTimeout(30000);

  await context.tracing.start({
    screenshots: true,
    snapshots: true,
  });

  page = await context.newPage();

  this.page = page;
});

After(async function () {
  if (stdoutBuffer.length > 0) {
    await this.attach(stdoutBuffer.join("\n"), "text/plain");
  }
});

After({ tags: "@ui" }, async function ({ pickle, result }) {
  const isFailed = result?.status === Status.FAILED;
  const scenarioName = sanitizeFileName(pickle.name);
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const video = page.video();

  if (isFailed) {
    await mkdir(screenshotsDir, { recursive: true });
    await mkdir(tracesDir, { recursive: true });

    const screenshotPath = path.join(
      screenshotsDir,
      `${scenarioName}_${timestamp}.png`,
    );
    const tracePath = path.join(tracesDir, `${scenarioName}_${timestamp}.zip`);

    const screenshot = await page.screenshot({
      path: screenshotPath,
      fullPage: true,
    });

    await this.attach(screenshot, "image/png");

    await context.tracing.stop({
      path: tracePath,
    });

    const traceBuffer = await readFile(tracePath);
    await this.attach(traceBuffer, "application/zip");
  } else {
    await context.tracing.stop();
  }

  await page.close();
  await context.close();

  if (video) {
    const videoPath = await video.path();

    if (isFailed) {
      const failedVideoPath = path.join(
        videosDir,
        `${scenarioName}_${timestamp}.webm`,
      );

      await rename(videoPath, failedVideoPath);
      const videoBuffer = await readFile(failedVideoPath);
      await this.attach(videoBuffer, "video/webm");
    } else {
      await rm(videoPath, { force: true });
    }
  }

  await browser.close();
});
