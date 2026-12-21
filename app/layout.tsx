

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ROADLINK",
  description: "Roadside assistance and driver services.",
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
