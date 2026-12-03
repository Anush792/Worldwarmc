"use client";

import React, { useState } from "react";
import {
  Kit,
  LeaderboardData,
  ServerEvent,
  ServerRule,
  ServerSettings,
} from "@/data/serverData";
import { X, Send } from "lucide-react";

interface ChatbotWidgetProps {
  settings: ServerSettings;
  kits: Kit[];
  leaderboard: LeaderboardData;
  rules: ServerRule[];
  events: ServerEvent[];
}

export default function ChatbotWidget({
  settings,
  kits,
  leaderboard,
  rules,
  events,
}: ChatbotWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: `Hey! I'm the ${settings.serverName} AI Assistant. Ask me about Admin ${settings.adminName}, Kits, In-Game Money (${settings.moneyRateRsPerMil} Rs/mil), Leaderboard, Rules, Events, or Discord/YouTube!`,
    },
  ]);

  const replyTo = (q: string): string => {
    const t = q.toLowerCase();
    if (t.includes("admin") || t.includes("eggchan") || t.includes("owner")) {
      return `WorldWarMC is led by Admin ${settings.adminName}. You can join Discord (${settings.discordUrl}) or subscribe on YouTube!`;
    }
    if (t.includes("discord")) {
      return `Join our official WorldWarMC Discord here: ${settings.discordUrl}`;
    }
    if (t.includes("youtube") || t.includes("yt")) {
      return `Watch Eggchan's official videos here: ${settings.youtubeUrl}`;
    }
    if (t.includes("money") || t.includes("coin") || t.includes("mil") || t.includes("25")) {
      return `In-game money costs ${settings.moneyRateRsPerMil} Rs per 1 Million coins. Use the calculator in the Kits & Money section and click Buy to scan the QR code!`;
    }
    if (t.includes("god")) {
      const god = kits.find((k) => k.id === "god");
      return `GOD KIT (Ultimate — Exclusive Elytra) is Rs ${god?.priceRs ?? 1200} and includes Full Netherite Armor, Elytra, Netherite Spear, Mace, 16 Totems, 16 Enchanted Golden Apples, 64 Firework Rockets, Bow, Crossbow, 4 Shulker Boxes, Beacon & more!`;
    }
    if (t.includes("kit") || t.includes("price") || t.includes("buy")) {
      return (
        "Our 6 kits are: " +
        kits.map((k) => `${k.name} (Rs ${k.priceRs})`).join(", ") +
        ". Click Buy on any kit to pay via QR and notify the Admin."
      );
    }
    if (t.includes("leaderboard") || t.includes("kill") || t.includes("rich") || t.includes("deadliest")) {
      const topKill = leaderboard.highestKills[0];
      const topRich = leaderboard.richestPlayers[0];
      const topDeadly = leaderboard.deadliestPlayers[0];
      return `Leaderboard leaders — Highest Kills: ${topKill?.name} (${topKill?.statValue}), Richest: ${topRich?.name} (${topRich?.statValue}), Deadliest: ${topDeadly?.name} (${topDeadly?.statValue}).`;
    }
    if (t.includes("rule")) {
      return `Key rules: ${rules.map((r) => r.title).join("; ")}.`;
    }
    if (t.includes("event")) {
      return `Active/Upcoming events: ${events.map((e) => `${e.title} (${e.date} — ${e.reward})`).join(" | ")}.`;
    }
    if (t.includes("ip") || t.includes("join") || t.includes("server")) {
      return `Connect to ${settings.serverName} at IP: ${settings.serverIp}.`;
    }
    return `I know everything about ${settings.serverName}! Ask me about Kits (Starter to God), In-Game Money (${settings.moneyRateRsPerMil} Rs/mil), QR payments, Leaderboard, Rules, Events, or Admin ${settings.adminName}.`;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMsg },
      { role: "bot", text: replyTo(userMsg) },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="w-80 sm:w-96 rounded-2xl border border-blue-500/40 bg-white dark:bg-[#0a1022] shadow-2xl overflow-hidden flex flex-col max-h-[480px]">
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-700 to-cyan-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/eggchan-mascot.png"
                alt="WorldWarMC Chat Logo"
                className="h-8 w-8 rounded-full bg-white object-cover ring-2 ring-white/70"
              />
              <div>
                <p className="text-sm font-extrabold">WorldWarMC AI</p>
                <p className="text-[10px] text-blue-100">Server Assistant</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-lg p-1 hover:bg-white/20">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 text-xs sm:text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-xl px-3 py-2 ${
                  m.role === "user"
                    ? "ml-auto bg-blue-600 text-white"
                    : "bg-slate-100 dark:bg-[#05070e] text-slate-800 dark:text-slate-200 border border-blue-500/20"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-blue-500/20 p-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about kits, rules, money..."
              className="flex-1 rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-500"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open WorldWarMC AI Chat"
          className="group flex items-center gap-2.5 rounded-full border-2 border-blue-400/70 bg-[#0a1022] p-1.5 pr-4 shadow-2xl shadow-blue-600/40 hover:scale-105 transition"
        >
          <img
            src="/images/eggchan-mascot.png"
            alt="Chat Logo"
            className="h-11 w-11 rounded-full bg-white object-cover"
          />
          <span className="text-xs font-extrabold text-white">Ask AI</span>
        </button>
      )}
    </div>
  );
}
