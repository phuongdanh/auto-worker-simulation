import { browserService } from './services/BrowserService';
import { scheduler } from './scheduler/Scheduler';
import { researchTask } from './tasks/researchTask';
import { discordTask } from './tasks/discordTask';
import { telegramTask } from './tasks/telegramTask';
import { idleTask } from './tasks/idleTask';
import { logger } from './utils/logger';

async function main() {
  logger.info('Starting Auto Worker Simulation...');

  try {
    // Initialize browser service
    await browserService.init();

    // Register tasks
    scheduler.addTask('Research', researchTask);
    // scheduler.addTask('Discord', discordTask);
    // scheduler.addTask('Telegram', telegramTask);
    // scheduler.addTask('Idle', idleTask);

    // Handle shutdown
    process.on('SIGINT', async () => {
      logger.info('Shutting down...');
      scheduler.stop();
      await browserService.close();
      process.exit(0);
    });

    // Start scheduler
    await scheduler.start();
  } catch (error) {
    logger.error('Critical error in main loop:', error);
    await browserService.close();
    process.exit(1);
  }
}

main();
