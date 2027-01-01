import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rovaforge.com"),

  title: {
    default: "RovaForge | Engineering What Comes Next",
    template: "%s | RovaForge",
  },

  description:
    "RovaForge (Private) Limited is a Sri Lankan engineering and technology company delivering software, AI, IoT, robotics, embedded systems and research-driven engineering solutions.",

  applicationName: "RovaForge",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", sizes: "512x512", type: "image/png" }],
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "https://rovaforge.com",
    siteName: "RovaForge",
    title: "RovaForge | Engineering What Comes Next",
    description:
      "Engineering, software, AI, IoT, robotics and research-driven technology solutions.",
    images: ["/images/rovaforge-wordmark.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "RovaForge | Engineering What Comes Next",
    description:
      "Engineering, software, AI, IoT, robotics and research-driven technology solutions.",
    images: ["/images/rovaforge-wordmark.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}