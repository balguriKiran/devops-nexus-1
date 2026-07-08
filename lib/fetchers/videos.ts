import { fetchFeed } from "./rss";
import { youtubeChannels } from "../data/youtube-channels";
import { VideoItem } from "@/types";

export async function getLatestVideos(limit = 24): Promise<VideoItem[]> {
  const results = await Promise.all(
    youtubeChannels.map(async (channel) => {
      const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channel.id}`;
      const items = await fetchFeed(url);
      return items.slice(0, 10).map((item) => ({
        title: item.title,
        link: item.link,
        publishedAt: item.pubDate,
        channel: channel.name,
      }));
    })
  );

  return results
    .flat()
    .filter((item) => item.title && item.link)
    .sort((a, b) => {
      const aTime = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const bTime = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return bTime - aTime;
    })
    .slice(0, limit);
}
