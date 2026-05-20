import { mouse, keyboard, Key, Point } from '@nut-tree-fork/nut-js';
import { windowManager } from 'node-window-manager';
import { logger } from '../utils/logger';
import { randomInt, randomSleep } from '../utils/random';
import { exec } from 'child_process';

export class DesktopService {
  async switchApp(appNamePart: string) {
    logger.info(`Attempting to switch to app: ${appNamePart}`);
    try {
      const windows = windowManager.getWindows();
      const targetWindow = windows.find((w) =>
        w.getTitle().toLowerCase().includes(appNamePart.toLowerCase()),
      );

      if (targetWindow) {
        logger.info(`Found window: ${targetWindow.getTitle()}. Bringing to front.`);
        targetWindow.bringToTop();
        await randomSleep(1000, 2000);
      } else {
        logger.warn(`Could not find window matching: ${appNamePart}`);
      }
    } catch (error) {
      logger.error('Error switching app:', error);
    }
  }

  async moveMouseRandomly() {
    logger.info('Moving mouse randomly...');
    const x = randomInt(100, 1000);
    const y = randomInt(100, 800);
    await mouse.setPosition(new Point(x, y));
    await randomSleep(500, 1500);
  }

  async simulateKeyboardShortcut(keys: Key[]) {
    logger.info(`Simulating keyboard shortcut: ${keys.join(' + ')}`);
    await keyboard.pressKey(...keys);
    await keyboard.releaseKey(...keys);
  }

  async typeText(text: string) {
    logger.info(`Typing text: ${text}`);
    await keyboard.type(text);
  }

  async openApp(appPath: string) {
    logger.info(`Opening app at path: ${appPath}`);
    const command = process.platform === 'darwin' ? `open -a "${appPath}"` : appPath;
    exec(command, (error) => {
      if (error) {
        logger.error(`Failed to open app: ${error.message}`);
      }
    });
    await randomSleep(3000, 5000);
  }
}

export const desktopService = new DesktopService();
