export interface YoutubeChannel {
  id: string; // Channel ID, starts with "UC..."
  name: string;
}

// YouTube publishes a free public RSS feed per channel — no API key needed:
//   https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID
//
// To find a channel's ID:
//   1. Open the channel's page (e.g. youtube.com/@handle)
//   2. Right-click → "View Page Source"
//   3. Ctrl+F for "channelId" — copy the value starting with "UC"
// (or use any of the free "YouTube channel ID finder" tools online)
//
// Only one is confirmed below — add the rest for the channels you actually
// watch (KodeKloud, Bret Fisher, DevOps Toolkit, AWS, Docker, Google Cloud
// Tech are all good candidates per your notes).
export const youtubeChannels: YoutubeChannel[] = [
  { id: "UCdngmbVKX1Tgre699-XLlUA", name: "TechWorld with Nana" },
  // { id: "UCxxxxxxxxxxxxxxxxxxxxxx", name: "KodeKloud" },
  // { id: "UCxxxxxxxxxxxxxxxxxxxxxx", name: "Bret Fisher" },
  // { id: "UCxxxxxxxxxxxxxxxxxxxxxx", name: "DevOps Toolkit" },
  // { id: "UCxxxxxxxxxxxxxxxxxxxxxx", name: "AWS" },
  // { id: "UCxxxxxxxxxxxxxxxxxxxxxx", name: "Docker" },
  // { id: "UCxxxxxxxxxxxxxxxxxxxxxx", name: "Google Cloud Tech" },
];
