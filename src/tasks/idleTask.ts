import { desktopService } from '../services/DesktopService';
import { randomInt, randomSleep } from '../utils/random';

export const idleTask = async () => {
  const movements = randomInt(5, 15);
  for (let i = 0; i < movements; i++) {
    await desktopService.moveMouseRandomly();
    await randomSleep(2000, 10000);
  }
};
