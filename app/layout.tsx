import type { Metadata } from 'next';
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';

export const metadata: Metadata = {
  title: "NISHAD'S PORTFOLIO",
  description: 'Nishad’s aerospace and mechanical engineering portfolio.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <GoogleAnalytics gaId="G-9FWJYGZ7PE" />
      </body>
    </html>
  );
}