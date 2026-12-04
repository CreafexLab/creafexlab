import type { Metadata, Viewport } from "next";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";

// We ship the Font Awesome stylesheet ourselves, so stop it injecting a second
// copy at runtime (which makes the icons flash oversized on first paint).
config.autoAddCss = false;

const title = "Creafex Lab | Software products by Vladimir Haltakov";
const description =
  "Creafex Lab is a Munich software company that owns and runs six self-serve apps built by solo founder Vladimir Haltakov, including SimplePost and Simple Photo.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Vladimir Haltakov", url: "https://haltakov.com" }],
  metadataBase: new URL("https://creafexlab.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://creafexlab.com/",
    type: "website",
    siteName: "Creafex Lab",
    locale: "en_US",
    images: [
      {
        url: "/social.jpg",
        width: 1200,
        height: 630,
        alt: "Creafex Lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@haltakov",
    images: ["/social.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#f8faff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
