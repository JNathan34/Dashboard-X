// Only fetched when someone opens the shortcut picker. The first six
// suggestions and the website field also work without this chunk.
import additional from './sites.json';
import {catalog} from './shared.js';

const popular={
  Streaming:['Netflix','Plex','YouTube','Twitch'],
  Music:['Spotify'],
  Social:['Discord','Reddit','WhatsApp','Instagram','TikTok','Telegram','LinkedIn','Pinterest','Bluesky','Facebook'],
  Google:['Gmail','Google Drive','Google Calendar','Google Maps','Google Photos','Google Keep','Google Meet','Gemini','YouTube'],
  Development:['GitHub','Cloudflare','Docker Hub'],
  AI:['ChatGPT','Gemini'],
  Work:['Slack','Notion','OneDrive','Microsoft Teams','Dropbox','Google Drive','Gmail'],
  Gaming:['Steam','Twitch','Discord'],
  Shopping:['Amazon','eBay'],
  Utilities:['DuckDuckGo'],
  'Home server':['Plex','Docker Hub','Cloudflare']
};

export const categories=Object.keys(additional);
const more=Object.values(additional).flat();
export const sites=[...catalog,...more];
export const groups=new Map(categories.map(category=>[
  category,[...catalog.filter(entry=>popular[category]?.includes(entry.name)),...additional[category]]
]));

function pathOf(value) {
  const url=new URL(value);
  return url.hostname.replace(/^www\./,'')+url.pathname.replace(/\/$/,'');
}
// Match by exact site and path. A service such as Google Flights should
// never supply the icon for an unrelated path on the same domain.
const paths=new Map(more.filter(site=>site.url).map(site=>[pathOf(site.url),site]));
export const lookup=value=>paths.get(pathOf(value));
