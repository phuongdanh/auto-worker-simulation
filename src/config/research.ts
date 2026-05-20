import type { Page } from 'playwright';
import { chance, randomInt, randomSleep } from '../utils/random';

export interface ResearchSite {
  url: string;
  search?: (query: string) => string;
  onVisit?: (page: Page) => Promise<void>;
}

const watchYoutubeVideo = async (page: Page) => {
  const thumbnail = page.locator('a#thumbnail[href*="/watch"]').first();
  await thumbnail.waitFor({ state: 'visible', timeout: 8000 });
  await thumbnail.click();

  await randomSleep(6000, 12000);

  const firstWatchUntil = Date.now() + randomInt(60, 240) * 1000;
  while (Date.now() < firstWatchUntil) {
    if (chance(0.35)) {
      const amount = randomInt(200, 600);
      await page.evaluate((y) => window.scrollBy(0, y), amount);
    }
    await randomSleep(4000, 10000);
  }

  if (chance(0.5)) {
    const related = page.locator('ytd-compact-video-renderer a#thumbnail').first();
    const visible = await related.isVisible().catch(() => false);
    if (visible) {
      await related.click();
      await randomSleep(6000, 12000);
      const nextWatchUntil = Date.now() + randomInt(45, 180) * 1000;
      while (Date.now() < nextWatchUntil) {
        if (chance(0.25)) {
          const amount = randomInt(200, 600);
          await page.evaluate((y) => window.scrollBy(0, y), amount);
        }
        await randomSleep(5000, 12000);
      }
    }
  }
};

export const researchSites: ResearchSite[] = [
  {
    url: 'https://www.google.com',
    search: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
  },
  {
    url: 'https://www.youtube.com',
    search: (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
    onVisit: watchYoutubeVideo,
  },
  {
    url: 'https://www.youtube.com/gaming',
    onVisit: watchYoutubeVideo,
  },
  {
    url: 'https://www.tiktok.com/explore',
    search: (q) => `https://www.tiktok.com/search?q=${encodeURIComponent(q)}`,
  },
  { url: 'https://www.tiktok.com/foryou' },
  { url: 'https://baomoi.com' },
  { url: 'https://thethao247.vn' },
  { url: 'https://vnexpress.net/bong-da' },
  { url: 'https://www.behance.net/galleries/motion' },
  { url: 'https://vimeo.com/categories/animation' },

  // International news
  { url: 'https://www.bbc.com/news' },
  { url: 'https://edition.cnn.com' },
  { url: 'https://www.reuters.com' },
  { url: 'https://www.theguardian.com/international' },
  { url: 'https://www.aljazeera.com' },
  { url: 'https://news.sky.com' },
  { url: 'https://www.bloomberg.com' },
  { url: 'https://apnews.com' },
];

export const researchKeywords: string[] = [
  // English — TikTok / short-form video editing
  'How to get more views on TikTok',
  'TikTok algorithm 2026 explained',
  'best CapCut effects for TikTok',
  'viral TikTok trends this week',
  'TikTok hashtag strategy',
  'short form video editing tips',
  'TikTok shop content ideas',
  'how to hook viewers in 3 seconds TikTok',
  'CapCut tutorial for beginners',
  'best aspect ratio for TikTok video',
  'TikTok monetization 2026',

  // English — YouTube / Reels / creator workflow
  'how to grow a YouTube channel in 2026',
  'YouTube Shorts strategy that works',
  'best video editing software for creators',
  'Instagram Reels viral formula',
  'Adobe Premiere Pro tips and tricks',
  'DaVinci Resolve color grading tutorial',
  'sound design for short form video',
  'b-roll ideas for talking head videos',
  'AI tools for video editors',
  'thumbnail design for high CTR',
  'content calendar for video creators',

  // Vietnamese — TikTok / video editing
  'Cách tăng view trên TikTok',
  'Xu hướng TikTok hôm nay',
  'Hướng dẫn CapCut cho người mới',
  'Cách edit video TikTok triệu view',
  'Hiệu ứng TikTok hot nhất',
  'Nhạc TikTok đang hot',
  'Cách kiếm tiền trên TikTok',
  'Mẹo dựng video ngắn viral',
  'Trend TikTok mới nhất',
  'Cách dựng video YouTube hấp dẫn',
  'Phần mềm edit video tốt nhất 2026',
  'Cách làm Reels Instagram viral',
  'Học Premiere Pro cơ bản',
  'Mẹo color grading trong DaVinci Resolve',

  // Vietnamese — general news / sports (context-switching like a real viewer)
  'Tin tức mới nhất hôm nay',
  'Tin tức bóng đá mới nhất',
  'Bóng đá V-League hôm nay',
  'Kết quả Ngoại hạng Anh',
  'Tin showbiz Việt hôm nay',
  'Thời sự 24h',
  'Tin nóng trong ngày',
  'Tin thế giới 24h',

  // English — world news / sports
  'world news today',
  'breaking news headlines',
  'global tech news',
  'Premier League results today',
  'Champions League fixtures',
  'football transfer news',
  'stock market today',
];
