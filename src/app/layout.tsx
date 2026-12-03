import type { Metadata } from "next";
import {
  DotGothic16,
  Inter,
  JetBrains_Mono,
  Newsreader,
  Noto_Sans_JP,
  Shippori_Mincho,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans-en",
  subsets: ["latin"],
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-serif-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const shipporiMincho = Shippori_Mincho({
  variable: "--font-journal-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dotGothic = DotGothic16({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ISHIKEN EMOTIONAL OBSERVATION — by C³ Creators | 感情の並存を観る観測室",
  description:
    "「良い日」「悪い日」と点数化せず、違和感や境界線、知的好奇心、遊び心の並存をそのまま残して振り返る私的感情観測アーカイブ。Keep Touching Childlike.",
  keywords: [
    "ISHIKEN EMOTIONAL OBSERVATION",
    "ISHIKEN LEXICON",
    "C³ Creators",
    "感情記録",
    "自己観測",
    "Sustainable Childlike",
  ],
};

const skinInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('emotional-observation-skin');
    var valid = saved === 'gallery' || saved === 'journal' || saved === 'observatory' || saved === 'playful';
    document.documentElement.dataset.skin = valid ? saved : 'gallery';
  } catch (e) {
    document.documentElement.dataset.skin = 'gallery';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      data-skin="gallery"
      className={`${inter.variable} ${notoSansJp.variable} ${jetbrainsMono.variable} ${newsreader.variable} ${shipporiMincho.variable} ${dotGothic.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: skinInitScript }} />
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23111827'/%3E%3Cpath d='M18 24L32 16L46 24V40L32 48L18 40Z' fill='none' stroke='%2338BDF8' stroke-width='3'/%3E%3Ccircle cx='32' cy='32' r='6' fill='%23FBBF24'/%3E%3C/svg%3E"
        />
      </head>
      <body className="min-h-full flex flex-col selection:bg-sky-200 selection:text-slate-900 dark:selection:bg-sky-700 dark:selection:text-white">
        {children}
      </body>
    </html>
  );
}
