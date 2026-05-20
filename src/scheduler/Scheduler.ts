import { logger } from '../utils/logger';
import { randomInt, randomSleep, randomPick } from '../utils/random';
import { config } from '../config';

export type TaskFunction = () => Promise<void>;

export class Scheduler {
  private tasks: Map<string, TaskFunction> = new Map();
  private running: boolean = false;

  addTask(name: string, task: TaskFunction) {
    this.tasks.set(name, task);
  }

  async start() {
    this.running = true;
    logger.info('Scheduler started.');

    while (this.running) {
      const taskNames = Array.from(this.tasks.keys());
      if (taskNames.length === 0) {
        logger.warn('No tasks added to scheduler. Waiting...');
        await randomSleep(10000, 20000);
        continue;
      }

      const taskName = randomPick(taskNames);
      const task = this.tasks.get(taskName)!;

      logger.info(`--- Starting Task: ${taskName} ---`);
      try {
        await task();
        logger.info(`--- Completed Task: ${taskName} ---`);
      } catch (error) {
        logger.error(`Error in task ${taskName}:`, error);
      }

      const nextIntervalMin = config.automation.taskIntervalMin * 60 * 1000;
      const nextIntervalMax = config.automation.taskIntervalMax * 60 * 1000;
      const waitTime = randomInt(nextIntervalMin, nextIntervalMax);

      logger.info(`Next task in ${Math.round(waitTime / 1000 / 60)} minutes...`);
      await randomSleep(waitTime, waitTime);
    }
  }

  stop() {
    this.running = false;
    logger.info('Scheduler stopped.');
  }
}

export const scheduler = new Scheduler();
