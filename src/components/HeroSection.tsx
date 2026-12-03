"use client";

import React, { useState } from "react";
import { ServerSettings } from "@/data/serverData";
import { Copy, Check, Youtube, MessageSquare, Swords, Sparkles } from "lucide-react";

interface HeroSectionProps {
  settings: ServerSettings;
  onExploreKits: () => void;
}

export default function HeroSection({ settings, onExploreKits }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);

  const copyIp = () => {
    navigator.clipboard?.writeText(settings.serverIp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="home">
      {/* Homepage Video Background Hero */}
      <section className="relative min-h-[78vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/eggchan_populated_village.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#05070e]/75 via-[#05070e]/60 to-[#05070e]" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-950/70 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-300 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            Admin: {settings.adminName} • Season Live
          </div>

          <img
            src="/images/worldwarmc-logo.jpg"
            alt="WorldWarMC Server Logo"
            className="mx-auto mb-6 h-32 w-auto rounded-2xl border-2 border-blue-500/50 shadow-2xl shadow-blue-600/30"
          />

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white drop-shadow-lg">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              {settings.serverName}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-200">
            High-stakes PvP, custom war kits, dynamic economy, and massive clan sieges. Gear up, dominate the leaderboards, and conquer the realm.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onExploreKits}
              className="flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/40 transition"
            >
              <Swords className="h-4 w-4" />
              Browse Kits & Store
            </button>

            <button
              onClick={copyIp}
              className="flex items-center gap-2 rounded-xl border border-blue-400/40 bg-[#0a1022]/85 hover:bg-[#0a1022] px-5 py-3.5 text-sm font-bold text-blue-200 backdrop-blur transition"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied IP!" : settings.serverIp}
            </button>

            <a
              href={settings.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-950/70 hover:bg-indigo-900/80 px-5 py-3.5 text-sm font-bold text-indigo-200 transition"
            >
              <MessageSquare className="h-4 w-4" />
              Discord
            </a>

            <a
              href={settings.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-950/70 hover:bg-red-900/80 px-5 py-3.5 text-sm font-bold text-red-200 transition"
            >
              <Youtube className="h-4 w-4" />
              YouTube
            </a>
          </div>
        </div>
      </section>

      {/* First Section with 1st Uploaded Image Background */}
      <section
        id="about"
        className="relative overflow-hidden border-y border-blue-500/20 py-16"
      >
        <div
          className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-15 dark:opacity-20 pointer-events-none"
          style={{ backgroundImage: "url('/images/eggchan-mascot.png')" }}
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 grid gap-8 md:grid-cols-2 items-center">
          <div className="rounded-2xl border border-blue-500/30 bg-white/85 dark:bg-[#0a1022]/85 p-7 backdrop-blur-md shadow-xl">
            <span className="inline-block rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-500 dark:text-blue-300">
              ABOUT SERVER
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold">
              Led by Admin <span className="text-blue-500">{settings.adminName}</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              WorldWarMC is a competitive survival &amp; war Minecraft server built for intense PvP, boss raids, and clan warfare. Connect with players on Discord, watch official drops on Eggchan&apos;s YouTube, and gear up from Starter to the Exclusive Elytra God Kit.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={settings.discordUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500 transition"
              >
                Join Discord Community
              </a>
              <a
                href={settings.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-500 dark:text-red-300 hover:bg-red-500/20 transition"
              >
                Subscribe to Eggchan
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Server Kits", value: "6 Tiers" },
              { label: "In-Game Money", value: `${settings.moneyRateRsPerMil} Rs / 1M` },
              { label: "Lead Admin", value: settings.adminName },
              { label: "Store Delivery", value: "QR + Instant Notice" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-blue-500/25 bg-white/85 dark:bg-[#0a1022]/85 p-5 backdrop-blur-md shadow-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-blue-300/70">
                  {stat.label}
                </p>
                <p className="mt-1 text-xl font-black text-blue-600 dark:text-cyan-300">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
