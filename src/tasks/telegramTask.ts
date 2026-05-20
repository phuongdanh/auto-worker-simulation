import { desktopService } from '../services/DesktopService';
import { randomSleep } from '../utils/random';
import { Key } from '@nut-tree-fork/nut-js';

export const telegramTask = async () => {
  await desktopService.switchApp('Telegram');
  await randomSleep(2000, 5000);

  // Simulate some activity in Telegram
  await desktopService.moveMouseRandomly();
  await randomSleep(1000, 3000);

  // Example: switch chats using Ctrl + Tab
  await desktopService.simulateKeyboardShortcut([Key.LeftControl, Key.Tab]);
  await randomSleep(2000, 4000);

  await desktopService.moveMouseRandomly();
};
