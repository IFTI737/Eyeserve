import type { Metadata, Viewport } from "next";
import { Big_Shoulders, IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const plex = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const shoulders = Big_Shoulders({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-shoulders", display: "swap" });
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EyeServe — Eye-controlled assistive robotic arm",
    template: "%s · EyeServe",
  },
  description:
    "EyeServe is a low-cost robotic arm that lets people with severe paralysis pick up water, medicine and everyday objects using only their eyes. Webcam gaze selection, camera-guided grasping and Bangla voice, for under ৳20,000.",
  keywords: ["assistive technology", "eye tracking", "robotic arm", "paralysis", "Bangladesh", "HCI", "EyeServe"],
  openGraph: {
    title: "EyeServe — Look. Blink. Reach.",
    description: "A low-cost, eye-controlled assistive robotic arm for people with severe paralysis.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edf2f7" },
    { media: "(prefers-color-scheme: dark)", color: "#070d1f" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plex.variable} ${plexMono.variable} ${shoulders.variable} ${newsreader.variable}`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
