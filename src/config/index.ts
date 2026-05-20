import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const isWindows = process.platform === 'win32';
const isMac = process.platform === 'darwin';

console.log(isWindows, isMac)

export const config = {
  chrome: {
    path: process.env.CHROME_PATH || (isWindows 
      ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' 
      : isMac 
        ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' 
        : 'google-chrome'),
    profilePath: process.env.CHROME_PROFILE_PATH || (isWindows
      ? path.join(process.env.LOCALAPPDATA || '', 'Google/Chrome/User Data')
      : isMac
        ? path.join(process.env.HOME || '', 'Library/Application Support/Google/Chrome')
        : path.join(process.env.HOME || '', '.config/google-chrome')),
    profileName: process.env.CHROME_PROFILE_NAME || 'Default',
  },
  automation: {
    minDelayMs: parseInt(process.env.MIN_DELAY_MS || '2000', 10),
    maxDelayMs: parseInt(process.env.MAX_DELAY_MS || '5000', 10),
    taskIntervalMin: parseInt(process.env.TASK_INTERVAL_MIN || '5', 10),
    taskIntervalMax: parseInt(process.env.TASK_INTERVAL_MAX || '15', 10),
  },
  apps: {
    discord: process.env.DISCORD_PATH || (isWindows ? 'discord' : '/Applications/Discord.app'),
    telegram: process.env.TELEGRAM_PATH || (isWindows ? 'telegram' : '/Applications/Telegram.app'),
    freeform: process.env.FREEFORM_PATH || (isWindows ? 'freeform' : '/Applications/Freeform.app'),
  },
  research: {
    minMinutes: parseInt(process.env.MIN_TIME_RESEARCH || '60', 10),
    maxMinutes: parseInt(process.env.MAX_TIME_RESEARCH || '200', 10),
  },
};
