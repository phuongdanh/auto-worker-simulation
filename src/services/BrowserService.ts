import { chromium, BrowserContext, Page } from 'playwright';
import { config } from '../config';
import { logger } from '../utils/logger';
import { randomInt, randomSleep } from '../utils/random';

export class BrowserService {
  private context: BrowserContext | null = null;

  async init() {
    logger.info('Initializing BrowserService with persistent context...');
    try {
      this.context = await chromium.launchPersistentContext(config.chrome.profilePath, {
        channel: 'chrome',
        executablePath: config.chrome.path,
        headless: false,
        ignoreDefaultArgs: ['--enable-automation'],
        args: [
          '--disable-blink-features=AutomationControlled',
          '--no-first-run',
          '--no-default-browser-check',
          `--profile-directory=${config.chrome.profileName}`,
        ],
        viewport: { width: 1920, height: 1080 },
      });
      logger.info('Browser context launched successfully.');
    } catch (error) {
      logger.error('Failed to launch browser context:', error);
      throw error;
    }
  }

  async openUrl(url: string): Promise<Page> {
    if (!this.context) throw new Error('Browser context not initialized');
    const page = await this.context.newPage();
    logger.info(`Navigating to ${url}...`);
    await page.goto(url, { waitUntil: 'networkidle' });
    return page;
  }

  async scrollRandomly(page: Page) {
    logger.info('Scrolling randomly...');
    const scrollCount = randomInt(3, 7);
    for (let i = 0; i < scrollCount; i++) {
      const scrollAmount = randomInt(300, 800);
      await page.evaluate((amount) => window.scrollBy(0, amount), scrollAmount);
      await randomSleep(1000, 3000);
    }
  }

  async close() {
    if (this.context) {
      logger.info('Closing browser context...');
      await this.context.close();
      this.context = null;
    }
  }

  async getPages(): Promise<Page[]> {
    return this.context?.pages() || [];
  }
}

export const browserService = new BrowserService();
