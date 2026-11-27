export type Lang = "en";

export type VideoCategory = "valley-issues" | "data" | "language-evidence";

export interface VideoSource {
  label: string;
  detail: string;
  url: string;
}

export interface AwarenessVideo {
  id: string;
  title: string;
  subtitle: string;
  category: VideoCategory;
  featured?: boolean;
  topicBadge: string;
  locationOrScope: string;
  reviewedDate: string;
  aspect: "9:16" | "16:9";
  durationLabel: string;
  fileSizeLabel: string;
  audioNote: string;
  videoUrl: string;
  posterUrl: string;
  downloadFilename: string;
  summary: string;
  keyFacts: string[];
  shareCaption: string;
  sources: VideoSource[];
  lang: Lang;
}

export const videoCategoryLabels: Record<VideoCategory, string> = {
  "valley-issues": "Valley Issues",
  data: "Data & Economy",
  "language-evidence": "Language & Evidence",
};

export const videos: AwarenessVideo[] = [
  {
    id: "sheshnag-alpine-lake",
    title: "Excavation near Sheshnag Alpine Lake: Hydrology, risks & official record",
    subtitle:
      "Why earthmoving along the upper Pahalgam trail sparked alarm around a 3,590 m glacial lake.",
    category: "valley-issues",
    featured: true,
    topicBadge: "Ecology & Alpine Lakes",
    locationOrScope: "Sheshnag Lake (3,590 m) · Anantnag district",
    reviewedDate: "27 November 2026",
    aspect: "9:16",
    durationLabel: "1:59",
    fileSizeLabel: "11.1 MB",
    audioNote: "Narrated with captions",
    videoUrl: "/videos/sheshnag-alpine-lake-9x16.mp4",
    posterUrl: "/videos/sheshnag-alpine-lake-poster.webp",
    downloadFilename: "sheshnag-alpine-lake-kashmiri-dev.mp4",
    summary:
      "In late November 2026, viral footage of a crawler excavator digging beside Sheshnag Alpine Lake (3,590 m, Pahalgam) sparked alarm across the Kashmir Valley. Using five independent expert lenses — journalism, geography, glaciology, downstream hydrology, and environmental law — this neutral documentary reel combines the viral video, Kashmiri and international press clippings, Copernicus Sentinel-2 satellite mapping, and official records side by side.",
    keyFacts: [
      "Glaciology & GLOF hazard: Listed in March 2025 among 14 high-risk glacial lakes in J&K (FGMC); a 2026 University of Kashmir Journal of Glaciology study found 155 regional glacial lakes grew 26% between 1992 and 2024.",
      "What it means for Kashmiris downstream: Held in by steep, loose glacial moraine, Sheshnag feeds the East Lidder River (10% of the Jhelum basin) — a 1,460 m drop supplying drinking water, apple orchards, and paddy farms across Pahalgam, Anantnag, and Bijbehara.",
      "Alpine ecology: Turf above the treeline takes decades to heal; silt or diesel runoff threatens Lidder brown trout and borders Overa–Aru Wildlife Sanctuary (425 km²), home to endangered Hangul deer, musk deer, and Himalayan brown bear.",
      "Official claims vs. missing proof: BRO cites the 2012 Supreme Court 12-ft track safety rule and officials deny debris reached the lake — yet that order barred motorable roads, and no public EIA, slope audit, NH-501 tunnel clarity, or independent local access has been released.",
    ],
    shareCaption:
      "What happens at Sheshnag Lake (3,590 m) travels downhill into Pahalgam, Anantnag, and Bijbehara via the Lidder River. Independent breakdown with the November 2026 excavator video, news records, Sentinel-2 watershed map, GLOF science, ecology, and missing public EIA audits: https://www.kashmiri.dev/videos#sheshnag-alpine-lake",
    sources: [
      {
        label: "Kashmir Observer (24 Nov 2026)",
        detail: "JKCAG petition seeking independent probe and warning of NGT action.",
        url: "https://kashmirobserver.net/2026/11/24/kashmir-environmental-group-seeks-probe-into-sheeshnag-excavation",
      },
      {
        label: "Kashmir Reader (25 Nov 2026)",
        detail:
          "Questions on missing environmental clearance, NH-501 alignment, and debris disposal.",
        url: "https://kashmirreader.com/2026/11/25/bro-clarification-does-not-address-environmental-clearance-tarigami/",
      },
      {
        label: "Kashmir Life (23 Nov 2026)",
        detail:
          "Reports on local mountaineer accounts, tunnel concerns, and long-term Anantnag lake stress.",
        url: "https://kashmirlife.net/earthmover-at-sheshnag-lake-raises-ecological-alarm-462410",
      },
      {
        label: "Al Jazeera English (24 Nov 2026)",
        detail:
          "International NewsFeed coverage of viral excavator footage and ecological concerns.",
        url: "https://www.aljazeera.com/video/newsfeed/2026/11/24/24-11-sv-sheshnag-lake-excavators-kashmir",
      },
      {
        label: "The Indian Express — Explained (24 Nov 2026)",
        detail: "Geography (3,590 m), track alignment background, and BRO statement.",
        url: "https://indianexpress.com/article/explained/excavators-at-sheshnag-lake-what-they-were-doing-why-they-dug-up-a-row-10976833",
      },
      {
        label: "The Hindu (23 Nov 2026)",
        detail: "BRO statement on track widening and political/civil society criticism.",
        url: "https://www.thehindu.com/news/national/jammu-and-kashmir/earthmover-at-amarnath-yatra-stopover-sheshnag-lake-draws-outrage-from-parties-and-locals/article71733818.ece",
      },
      {
        label: "The Hindu (25 Nov 2026)",
        detail: "J&K Forest Minister Altaf Ahmad Kaloo's site inspection statement.",
        url: "https://www.thehindu.com/news/national/jammu-and-kashmir/no-tampering-violation-found-at-sheshnag-lake-jk-minister-altaf-kaloo/article71741828.ece",
      },
      {
        label: "Journal of Glaciology (2026)",
        detail:
          "University of Kashmir peer-reviewed GLOF susceptibility and +26% glacial lake expansion study.",
        url: "https://www.cambridge.org/core/journals/journal-of-glaciology/article/glacial-lake-outburst-flood-susceptibility-and-potential-downstream-implications-across-the-kashmir-himalaya/501837D9ABC0A452DD68841F1225D78D",
      },
      {
        label: "Overa–Aru Wildlife Sanctuary Reference",
        detail:
          "Overa–Aru (425 km² notified) catchment and Hangul / musk deer / brown bear habitat.",
        url: "https://en.wikipedia.org/wiki/Overa-Aru_Wildlife_Sanctuary",
      },
      {
        label: "Central Water Commission (Aug 2025)",
        detail: "Monthly Himalayan glacial lake and water-body monitoring report.",
        url: "https://cwc.gov.in/sites/default/files/Monitoring_Report_Aug_2025.pdf",
      },
    ],
    lang: "en",
  },
  {
    id: "kashmir-in-numbers",
    title: "Kashmir Valley in Numbers: People, Literacy, Small Businesses & Wi-Fi",
    subtitle: "Four key Census 2011 and 2025 NSO survey figures across all 10 Valley districts.",
    category: "data",
    topicBadge: "Valley Statistics",
    locationOrScope: "Kashmir Valley (10 districts)",
    reviewedDate: "13 November 2026",
    aspect: "9:16",
    durationLabel: "0:32",
    fileSizeLabel: "3.2 MB",
    audioNote: "Narrated with captions",
    videoUrl: "/videos/kashmir-in-numbers-9x16.mp4",
    posterUrl: "/videos/kashmir-in-numbers-poster.webp",
    downloadFilename: "kashmir-in-numbers-kashmiri-dev.mp4",
    summary:
      "A quick, shareable vertical reel walking through Census 2011 population (6,888,475) and combined age 7+ literacy (62.97%), alongside NSO ASUSE 2025 small-business counts (615,571 units) and the gap between Kashmir Valley home internet access (97.41%) and fixed home Wi-Fi (6.66%).",
    keyFacts: [
      "6,888,475 people across 10 Kashmir Valley districts with a 62.97% combined age 7+ literacy rate (Census 2011).",
      "615,571 unincorporated non-agricultural businesses in the Valley, excluding residential rentals (NSO ASUSE 2025).",
      "97.41% of surveyed Kashmir Valley homes report internet access, yet only 6.66% have fixed home Wi-Fi (NSO CMS: Telecom, Jan–Mar 2025).",
    ],
    shareCaption:
      "6.89M people (Census 2011), 615,571 small businesses (NSO ASUSE 2025), and why 97.41% Kashmir Valley home internet access still means just 6.66% fixed Wi-Fi. Explore all 10 districts at https://www.kashmiri.dev/stats",
    sources: [
      {
        label: "Census of India 2011 (Anantnag to Kupwara)",
        detail: "District population and age 7+ literacy denominators across 10 Valley districts.",
        url: "https://censusindia.gov.in/nada/index.php/catalog/6191",
      },
      {
        label: "NSO ASUSE 2025 Microdata",
        detail:
          "Annual Survey of Unincorporated Sector Enterprises (Jan–Dec 2025), excluding residential rentals (NIC 68108).",
        url: "https://microdata.gov.in/NADA/index.php/catalog/284",
      },
      {
        label: "NSO CMS: Telecom 2025",
        detail:
          "Comprehensive Modular Survey: Telecom (Jan–Mar 2025), Kashmir Valley (NSS Region 013) household internet and fixed Wi-Fi indicators.",
        url: "https://microdata.gov.in/NADA/index.php/catalog/237",
      },
    ],
    lang: "en",
  },
  {
    id: "three-scripts-of-kashmir",
    title: "Three Scripts of Kashmir & How Historical Evidence Works",
    subtitle:
      "Perso-Arabic, Devanagari, and Sharada scripts — plus how sources are checked to 1947.",
    category: "language-evidence",
    topicBadge: "Koshur & History",
    locationOrScope: "Language scripts & pre-1947 evidence",
    reviewedDate: "27 November 2026",
    aspect: "16:9",
    durationLabel: "0:45",
    fileSizeLabel: "3.4 MB",
    audioNote: "Narrated with captions",
    videoUrl: "/videos/three-scripts-of-kashmir-16x9.mp4",
    posterUrl: "/videos/three-scripts-of-kashmir-poster.webp",
    downloadFilename: "three-scripts-of-kashmir-kashmiri-dev.mp4",
    summary:
      "An animated 16:9 classroom and social explainer comparing Kashmir's three scripts (Perso-Arabic, Devanagari, and historical Sharada) and showing why history writing separates established archaeology, inherited tradition, and scholarly debate.",
    keyFacts: [
      "Perso-Arabic (Nastaʿlīq) is the official script for Kashmiri today; Devanagari is also used, and Sharada dates back to c. 8th century manuscripts.",
      "Historical entries separate archaeology (Burzahom & Gufkral), inherited chronicles (Nilamata Purana), and literary history (Rajatarangini).",
      "Designed in plain English (B1/B2) for classrooms and quick reference.",
    ],
    shareCaption:
      "One language, three scripts: how Koshur is written in Perso-Arabic, Devanagari, and historical Sharada — plus how Kashmiri history separates evidence from myth. Watch at https://www.kashmiri.dev/videos#three-scripts-of-kashmir",
    sources: [
      {
        label: "Unicode Standard — Sharada Script Chart (U+11180)",
        detail: "Official Unicode character code chart and historical script summary.",
        url: "https://www.unicode.org/charts/PDF/U11180.pdf",
      },
      {
        label: "Sharada Script Reference & Manuscript History",
        detail: "Historical overview of birch-bark and stone inscriptions in Kashmir.",
        url: "https://en.wikipedia.org/wiki/Sharada_script",
      },
    ],
    lang: "en",
  },
];
