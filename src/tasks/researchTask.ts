import { browserService } from '../services/BrowserService';
import { config } from '../config';
import { researchSites, researchKeywords } from '../config/research';
import { chance, randomInt, randomPick, randomSleep } from '../utils/random';
import { logger } from '../utils/logger';

export const researchTask = async () => {
  const durationMin = randomInt(config.research.minMinutes, config.research.maxMinutes);
  const deadline = Date.now() + durationMin * 60 * 1000;
  logger.info(`Research task will run for ~${durationMin} minutes.`);

  while (Date.now() < deadline) {
    const site = randomPick(researchSites);
    const useSearch = site.search && chance(0.6);
    const targetUrl = useSearch ? site.search!(randomPick(researchKeywords)) : site.url;

    let page;
    try {
      page = await browserService.openUrl(targetUrl);
      await randomSleep(3000, 8000);
      await browserService.scrollRandomly(page);
      await randomSleep(5000, 15000);

      if (site.onVisit) {
        try {
          await site.onVisit(page);
        } catch (error) {
          logger.warn(`onVisit failed for ${site.url}: ${(error as Error).message}`);
        }
      } else if (chance(0.5)) {
        await browserService.scrollRandomly(page);
        await randomSleep(3000, 10000);
      }
    } catch (error) {
      logger.warn(`Research iteration failed for ${targetUrl}: ${(error as Error).message}`);
    } finally {
      if (page && !page.isClosed()) await page.close();
    }
  }

  logger.info('Research task duration reached — wrapping up.');
};
