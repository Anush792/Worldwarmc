"use client";

import React, { useState } from "react";
import { ServerEvent, ServerRule } from "@/data/serverData";
import { ShieldAlert, Calendar, Gift } from "lucide-react";

interface RulesEventsSectionProps {
  rules: ServerRule[];
  events: ServerEvent[];
}

export default function RulesEventsSection({
  rules,
  events,
}: RulesEventsSectionProps) {
  const [view, setView] = useState<"rules" | "events">("rules");

  return (
    <section
      id="rules-events"
      className="mx-auto max-w-7xl px-4 py-16 border-t border-blue-500/15"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-500 dark:text-blue-300">
            Community &amp; Schedule
          </span>
          <h2 className="mt-2 text-3xl font-black">
            Server <span className="text-blue-500">Rules &amp; Events</span>
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-blue-500/30 bg-white dark:bg-[#0a1022] p-1">
          <button
            onClick={() => setView("rules")}
            className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
              view === "rules"
                ? "bg-blue-600 text-white"
                : "text-slate-600 dark:text-slate-300 hover:text-blue-400"
            }`}
          >
            Server Rules ({rules.length})
          </button>
          <button
            onClick={() => setView("events")}
            className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
              view === "events"
                ? "bg-blue-600 text-white"
                : "text-slate-600 dark:text-slate-300 hover:text-blue-400"
            }`}
          >
            Events ({events.length})
          </button>
        </div>
      </div>

      {view === "rules" ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {rules.map((rule, idx) => (
            <div
              key={rule.id}
              className="rounded-2xl border border-blue-500/25 bg-white dark:bg-[#0a1022] p-5 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-500 dark:text-cyan-300">
                  <ShieldAlert className="h-4 w-4" />
                  Rule #{idx + 1}
                </span>
                <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-xs font-bold text-blue-500 dark:text-blue-300">
                  {rule.severity}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold">{rule.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {rule.description}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="rounded-2xl border border-blue-500/25 bg-white dark:bg-[#0a1022] p-6 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      ev.status === "Live"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : ev.status === "Weekly"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-amber-500/20 text-amber-400"
                    }`}
                  >
                    {ev.status}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {ev.date}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold">{ev.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {ev.description}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-blue-500/10 px-3 py-2 text-xs font-bold text-blue-500 dark:text-cyan-300">
                <Gift className="h-4 w-4 shrink-0" />
                Reward: {ev.reward}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
