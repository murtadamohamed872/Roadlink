
import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterSW from "./register-sw";

export const metadata: export const metadata: Metadata = {
  title: "ROADLINK | Your Road. Your Support.",
  description: "A multilingual roadside assistance connection platform.",
  applicationName: "ROADLINK",
  manifest: "/public/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ROADLINK",
  },
  icons: {
    icon: "/public/17882A21-F627-401F-8C7C-C04FCBBB52ED.png",
    apple: "/public/17882A21-F627-401F-8C7C-C04FCBBB52ED.png",
  },
};
  description: "A multilingual roadside assistance connection platform.",
  applicationName: "ROADLINK",
  manifest: manifest: "/public/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ROADLINK",
  },
  icons: {
  icons: {
icons: {
  icon: "/public/Public/17882A21-F627-401F-8C7C-C04FCBBB52ED.png",
  apple: "/public/Public/17882A21-F627-401F-8C7C-C04FCBBB52ED.png",
},
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <RegisterSW />
        {children}
      </body>
    </html>
  );
}
