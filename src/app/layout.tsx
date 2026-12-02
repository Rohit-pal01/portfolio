import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rohit Pal Portfolio",
  description:
    "Official portfolio of Rohit Pal — AI & Software Developer.",
  keywords: [
    "Rohit Pal",
    "AI Developer",
    "Software Developer",
    "Python",
    "FastAPI",
    "React.js",
    "TypeScript",
    "MSIT",
    "Portfolio",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  authors: [{ name: "Rohit Pal" }],
  creator: "Rohit Pal",
  openGraph: {
    title: "Rohit Pal Portfolio",
    description:
      "Official portfolio of Rohit Pal — AI & Software Developer.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-bg text-text font-sans antialiased selection:bg-accent selection:text-bg">
        {children}
      </body>
    </html>
  );
}
