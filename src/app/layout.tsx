import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorldWarMC — Official Minecraft Server",
  description:
    "WorldWarMC Minecraft Server led by Admin Eggchan. Shop Kits, In-Game Money, Leaderboards, Rules, Events & Live Support.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-50 text-slate-900 dark:bg-[#05070e] dark:text-slate-100 transition-colors duration-300 antialiased">
        {children}
      </body>
    </html>
  );
}
