import type { Metadata } from "next";
import { QueryProvider } from "@/app/providers";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "WebZee Solutions — Premium Digital Agency",
  description:
    "WebZee Solutions builds future-proof Web & Mobile Applications, Digital Marketing, and UI/UX Design for ambitious brands.",
  metadataBase: new URL("https://webzee.solutions"),
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "WebZee Solutions — Premium Digital Agency",
    description:
      "WebZee Solutions builds future-proof Web & Mobile Applications, Digital Marketing, and UI/UX Design for ambitious brands.",
    type: "website",
    images: [
      {
        url: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f1a5e41a-e43c-4361-bc7a-8dfe3fabeb79/id-preview-c6b3e4b5--1cac43a4-f953-4896-8727-5267707b113d.lovable.app-1782220127023.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebZee Solutions — Premium Digital Agency",
    description:
      "WebZee Solutions builds future-proof Web & Mobile Applications, Digital Marketing, and UI/UX Design for ambitious brands.",
    images: [
      "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f1a5e41a-e43c-4361-bc7a-8dfe3fabeb79/id-preview-c6b3e4b5--1cac43a4-f953-4896-8727-5267707b113d.lovable.app-1782220127023.png",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
