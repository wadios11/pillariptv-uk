export interface ChannelCategory {
  id: string;
  region: "UK & Ireland" | "Europe" | "North America" | "Asia" | "Africa" | "Oceania";
  country: string;
  flag: string;
  description: string;
  sampleGroups: {
    groupName: string;
    items: string[];
  }[];
}

/**
 * Editable UK & International Channel Category Directory.
 * Note: Entries represent content categories and regional groupings rather than
 * guaranteed carriage of any specific third-party broadcaster. Verify live
 * catalogue availability during a 24-hour trial before subscribing.
 */
export const CHANNEL_DIRECTORY_NOTE =
  "Channel line-ups and regional feeds vary by subscription bouquet and licensing region. Request a 24-hour free trial to inspect live categories on your own device before choosing a plan.";

export const CHANNEL_CATEGORIES: ChannelCategory[] = [
  {
    id: "united-kingdom",
    region: "UK & Ireland",
    country: "United Kingdom",
    flag: "🇬🇧",
    description:
      "Comprehensive UK entertainment, regional television across England, Scotland, Wales and Northern Ireland, football & sports categories, cinema, news, documentaries and family viewing.",
    sampleGroups: [
      {
        groupName: "UK Regional & General Entertainment",
        items: [
          "UK National Entertainment Feeds (HD & FHD)",
          "England Regional Television (London, North West, Midlands, Yorkshire, South East)",
          "Scotland Regional Programming & News",
          "Wales Regional Programming & Cymru Feeds",
          "Northern Ireland Regional Programming",
          "UK Drama, Comedy & Catch-Up Bouquets",
        ],
      },
      {
        groupName: "UK Sports & Matchday Categories",
        items: [
          "British Football & Premier League Matchday Coverage",
          "EFL Championship, League One & Domestic Cups",
          "European Club Football Competitions",
          "Rugby Union (Six Nations & Premiership Rugby)",
          "England & International Cricket Feeds",
          "Motorsport, Formula 1, Boxing, UFC & Darts",
        ],
      },
      {
        groupName: "UK News, Cinema & Documentaries",
        items: [
          "24-Hour UK & International Rolling News",
          "British & Global Cinema Categories (HD & 4K UHD)",
          "Nature, History & Science Documentaries",
          "Kids, Family & Educational Channels",
          "UK Music, Lifestyle & Cooking Channels",
        ],
      },
    ],
  },
  {
    id: "ireland",
    region: "UK & Ireland",
    country: "Ireland",
    flag: "🇮🇪",
    description:
      "Irish national entertainment, GAA sports, rugby, regional news and cultural programming.",
    sampleGroups: [
      {
        groupName: "Ireland Entertainment & Sports",
        items: [
          "Irish General Entertainment & Drama",
          "GAA Gaelic Football & Hurling Coverage",
          "Irish Rugby & Racing Feeds",
          "National News & Current Affairs",
          "Irish-Language Cultural Programming",
        ],
      },
    ],
  },
  {
    id: "france",
    region: "Europe",
    country: "France",
    flag: "🇫🇷",
    description: "French national channels, Ligue football, cinema and rolling news.",
    sampleGroups: [
      {
        groupName: "France General, Sports & Cinema",
        items: [
          "French National Entertainment",
          "French Football & Motorsport Feeds",
          "French Cinema & Documentaries",
          "24-Hour French News",
        ],
      },
    ],
  },
  {
    id: "germany",
    region: "Europe",
    country: "Germany",
    flag: "🇩🇪",
    description: "German entertainment, Bundesliga sports coverage, news and documentaries.",
    sampleGroups: [
      {
        groupName: "Germany General & Sports",
        items: [
          "German Public & Private Entertainment",
          "German Football & Sports Bouquets",
          "German Cinema, Kids & News",
        ],
      },
    ],
  },
  {
    id: "spain",
    region: "Europe",
    country: "Spain",
    flag: "🇪🇸",
    description: "Spanish entertainment, La Liga football coverage, cinema and regional news.",
    sampleGroups: [
      {
        groupName: "Spain General & Sports",
        items: [
          "Spanish National & Regional TV",
          "Spanish Football & Tennis Categories",
          "Spanish Cinema & Family Feeds",
        ],
      },
    ],
  },
  {
    id: "italy",
    region: "Europe",
    country: "Italy",
    flag: "🇮🇹",
    description: "Italian television, Serie A football, motorsport and cinema categories.",
    sampleGroups: [
      {
        groupName: "Italy General & Sports",
        items: [
          "Italian Entertainment & Drama",
          "Italian Football & MotoGP Categories",
          "Italian News & Documentaries",
        ],
      },
    ],
  },
  {
    id: "netherlands",
    region: "Europe",
    country: "Netherlands",
    flag: "🇳🇱",
    description: "Dutch entertainment, Eredivisie sports, news and family viewing.",
    sampleGroups: [
      {
        groupName: "Netherlands Bouquets",
        items: [
          "Dutch National & Entertainment Feeds",
          "Dutch Football & Cycling Coverage",
          "Dutch Kids & Documentaries",
        ],
      },
    ],
  },
  {
    id: "canada-us",
    region: "North America",
    country: "North America (International)",
    flag: "🌍",
    description: "International English-language news, cinema, and North American sports for expats in the UK.",
    sampleGroups: [
      {
        groupName: "International English Categories",
        items: [
          "International English Entertainment & Drama",
          "International Business & World News",
          "International Sports Categories",
          "Documentaries & Science",
        ],
      },
    ],
  },
  {
    id: "south-asia",
    region: "Asia",
    country: "South Asia & Middle East",
    flag: "🌏",
    description: "Popular UK diaspora entertainment, cricket, cinema, and news bouquets.",
    sampleGroups: [
      {
        groupName: "South Asian & International Feeds",
        items: [
          "Hindi, Urdu, Punjabi & Bengali Entertainment",
          "International Cricket & Sports",
          "Cinema, Music & News Categories",
          "Middle East & Arabic General Entertainment",
        ],
      },
    ],
  },
  {
    id: "africa",
    region: "Africa",
    country: "Africa",
    flag: "🌍",
    description: "African regional entertainment, football, music and news programming.",
    sampleGroups: [
      {
        groupName: "African Regional Categories",
        items: [
          "West, East & Southern African Entertainment",
          "African Cup & Continental Football",
          "Regional News, Cinema & Music",
        ],
      },
    ],
  },
  {
    id: "oceania",
    region: "Oceania",
    country: "Australia & New Zealand",
    flag: "🇦🇺",
    description: "Australian and New Zealand entertainment, rugby, cricket and news.",
    sampleGroups: [
      {
        groupName: "Oceania Categories",
        items: [
          "Australian & NZ National Entertainment",
          "Rugby Union, Rugby League & Cricket",
          "Regional News & Lifestyle",
        ],
      },
    ],
  },
];
