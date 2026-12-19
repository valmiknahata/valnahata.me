import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Valmik Nahata",
  description: "AI researcher, UC San Diego",
  icons: {
    icon: "/icon.svg",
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
        <link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,1..1000&display=swap" rel="stylesheet" />
        <script src="https://code.iconify.design/iconify-icon/1.0.8/iconify-icon.min.js"></script>

        {/* Preload gallery photo on site start */}
        <link rel="preload" as="image" href="/images/gallery/metro-blur.jpg" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
