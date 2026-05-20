import { desktopService } from '../services/DesktopService';
import { randomSleep } from '../utils/random';
import { Key } from '@nut-tree-fork/nut-js';

export const discordTask = async () => {
  await desktopService.switchApp('Discord');
  await randomSleep(2000, 5000);

  // Simulate some activity in Discord
  // e.g., move mouse, scroll (if supported by shortcut or mouse)
  await desktopService.moveMouseRandomly();
  await randomSleep(1000, 3000);

  // Example: switch channels using Alt + Up/Down (Discord shortcut)
  await desktopService.simulateKeyboardShortcut([Key.LeftAlt, Key.Down]);
  await randomSleep(2000, 4000);

  await desktopService.moveMouseRandomly();
};
