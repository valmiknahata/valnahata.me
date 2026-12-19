import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://valnahata.me"),
  title: "Valmik Nahata",
  description: "Machine intelligence for science.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Valmik Nahata",
    description: "Machine intelligence for science.",
    url: "https://valnahata.me",
    siteName: "Valmik Nahata",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Valmik Nahata — Machine intelligence for science.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valmik Nahata",
    description: "Machine intelligence for science.",
    images: ["/og-image.png"],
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,1..1000&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="image" href="/images/gallery/metro-blur.jpg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
