"use client";

import React from "react";
import { LeaderboardData, LeaderboardPlayer } from "@/data/serverData";
import { Swords, Coins, Skull, ExternalLink } from "lucide-react";

interface LeaderboardSectionProps {
  leaderboard: LeaderboardData;
}

function LeaderboardColumn({
  title,
  icon,
  players,
  accentClass,
}: {
  title: string;
  icon: React.ReactNode;
  players: LeaderboardPlayer[];
  accentClass: string;
}) {
  return (
    <div className="rounded-2xl border border-blue-500/25 bg-white dark:bg-[#0a1022] p-6 shadow-xl">
      <div className="flex items-center gap-2.5 border-b border-blue-500/20 pb-4">
        <div className={`rounded-xl p-2 ${accentClass}`}>{icon}</div>
        <h3 className="text-lg font-extrabold">{title}</h3>
      </div>

      <div className="mt-4 space-y-3">
        {players.map((p, index) => (
          <div
            key={p.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-blue-500/15 bg-slate-50 dark:bg-[#05070e]/80 p-3 hover:border-blue-400/50 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                  index === 0
                    ? "bg-amber-400 text-slate-950"
                    : index === 1
                    ? "bg-slate-300 text-slate-900"
                    : index === 2
                    ? "bg-amber-700 text-white"
                    : "bg-blue-500/20 text-blue-400"
                }`}
              >
                #{index + 1}
              </span>
              <img
                src={p.avatar}
                alt={p.name}
                className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-blue-500/40"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">{p.name}</p>
                <p className="text-xs font-semibold text-blue-500 dark:text-cyan-300">
                  {p.statValue}
                </p>
              </div>
            </div>

            <a
              href={p.discord}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-500/15 px-2.5 py-1.5 text-xs font-bold text-indigo-500 dark:text-indigo-300 hover:bg-indigo-500/25 transition"
            >
              Discord
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LeaderboardSection({
  leaderboard,
}: LeaderboardSectionProps) {
  return (
    <section id="leaderboard" className="mx-auto max-w-7xl px-4 py-16 border-t border-blue-500/15">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-500 dark:text-blue-300">
          Hall of Fame
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-black">
          Server <span className="text-blue-500">Leaderboards</span>
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Top warriors, wealthiest tycoons, and deadliest PvP legends across WorldWarMC.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <LeaderboardColumn
          title="Highest Kills"
          icon={<Swords className="h-5 w-5 text-blue-400" />}
          players={leaderboard.highestKills}
          accentClass="bg-blue-500/15"
        />
        <LeaderboardColumn
          title="Richest Players"
          icon={<Coins className="h-5 w-5 text-amber-400" />}
          players={leaderboard.richestPlayers}
          accentClass="bg-amber-500/15"
        />
        <LeaderboardColumn
          title="Deadliest Players"
          icon={<Skull className="h-5 w-5 text-cyan-400" />}
          players={leaderboard.deadliestPlayers}
          accentClass="bg-cyan-500/15"
        />
      </div>
    </section>
  );
}
