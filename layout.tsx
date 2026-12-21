import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROADLINK | Help is closer than you think",
  description: "A multilingual roadside assistance connection platform."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
