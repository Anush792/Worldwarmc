"use client";

import React, { useState } from "react";
import { ServerSettings } from "@/data/serverData";
import { Sun, Moon, Shield, Menu, X, Youtube, MessageSquare, Info } from "lucide-react";

interface NavbarProps {
  settings: ServerSettings;
  isDark: boolean;
  onToggleTheme: () => void;
  activeTab: string;
  onNavigate: (sectionId: string) => void;
  pendingOrdersCount: number;
}

export default function Navbar({
  settings,
  isDark,
  onToggleTheme,
  activeTab,
  onNavigate,
  pendingOrdersCount,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const links = [
    { id: "home", label: "Home" },
    { id: "kits", label: "Kits & Money" },
    { id: "leaderboard", label: "Leaderboard" },
    { id: "rules-events", label: "Rules & Events" },
    { id: "admin", label: "Admin" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-blue-500/20 bg-white/85 dark:bg-[#05070e]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-3 text-left"
        >
          <img
            src="/images/worldwarmc-logo.jpg"
            alt="WorldWarMC Logo"
            className="h-10 w-10 rounded-lg object-cover ring-2 ring-blue-500/60 shadow-md shadow-blue-500/20"
          />
          <div>
            <span className="block text-lg font-extrabold tracking-wide bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {settings.serverName}
            </span>
            <span className="block text-[11px] font-medium text-slate-500 dark:text-blue-300/70">
              {settings.serverIp}
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          <div className="relative">
            <button
              onClick={() => setAboutOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 hover:text-blue-400 transition"
            >
              <Info className="h-4 w-4 text-blue-400" />
              About Server
            </button>
            {aboutOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-xl border border-blue-500/30 bg-white dark:bg-[#0a1022] p-4 shadow-2xl z-50">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Server Info
                </p>
                <p className="mt-1 text-sm font-semibold">
                  Admin: <span className="text-blue-400">{settings.adminName}</span>
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  IP: {settings.serverIp}
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={settings.discordUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-blue-600/15 px-3 py-2 text-xs font-semibold text-blue-500 dark:text-blue-300 hover:bg-blue-600/25 transition"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Join Discord Server
                  </a>
                  <a
                    href={settings.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-red-600/15 px-3 py-2 text-xs font-semibold text-red-500 dark:text-red-300 hover:bg-red-600/25 transition"
                  >
                    <Youtube className="h-4 w-4" />
                    Eggchan YouTube
                  </a>
                </div>
              </div>
            )}
          </div>

          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => onNavigate(l.id)}
              className={`relative rounded-lg px-3 py-2 text-sm font-semibold transition ${
                activeTab === l.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 hover:text-blue-400"
              }`}
            >
              <span className="flex items-center gap-1.5">
                {l.id === "admin" && <Shield className="h-3.5 w-3.5" />}
                {l.label}
                {l.id === "admin" && pendingOrdersCount > 0 && (
                  <span className="ml-1 rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-black">
                    {pendingOrdersCount}
                  </span>
                )}
              </span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
            className="flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-500 dark:text-blue-300 hover:bg-blue-500/20 transition"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden rounded-lg border border-blue-500/30 p-2 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-blue-500/20 bg-white dark:bg-[#05070e] px-4 py-3 space-y-2">
          <div className="rounded-lg bg-blue-500/10 p-3 text-xs space-y-1.5">
            <div className="font-bold text-blue-400">
              About Server • Admin: {settings.adminName}
            </div>
            <div className="flex gap-3">
              <a
                href={settings.discordUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 underline"
              >
                Discord
              </a>
              <a
                href={settings.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-red-400 underline"
              >
                YouTube
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => {
                  onNavigate(l.id);
                  setMobileOpen(false);
                }}
                className={`rounded-lg px-3 py-2 text-sm font-semibold text-left ${
                  activeTab === l.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 dark:bg-[#0a1022]"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
