"use client";

import React, { useState } from "react";
import { Kit, ServerSettings } from "@/data/serverData";
import { ShoppingCart, Coins, Crown, CheckCircle2 } from "lucide-react";

interface KitsStoreSectionProps {
  kits: Kit[];
  settings: ServerSettings;
  onBuy: (itemName: string, amountRs: number) => void;
}

export default function KitsStoreSection({
  kits,
  settings,
  onBuy,
}: KitsStoreSectionProps) {
  const [millions, setMillions] = useState<number>(4);
  const totalMoneyPrice = Math.max(1, millions) * settings.moneyRateRsPerMil;

  return (
    <section id="kits" className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-500 dark:text-blue-300">
          Server Store
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-black">
          Combat Kits &amp; <span className="text-blue-500">Gear</span>
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Choose your loadout from Starter to Ultimate God Kit. Instant QR checkout sends a notice directly to Admin {settings.adminName}.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {kits.map((kit) => (
          <div
            key={kit.id}
            className="flex flex-col justify-between rounded-2xl border border-blue-500/25 bg-white dark:bg-[#0a1022] p-6 shadow-xl hover:border-blue-400/60 transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r ${kit.accent} px-3 py-1 text-xs font-bold text-white`}
                >
                  {kit.id === "god" && <Crown className="h-3.5 w-3.5" />}
                  {kit.tier}
                </span>
                <span className="text-xl font-black text-blue-600 dark:text-cyan-300">
                  Rs {kit.priceRs}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-extrabold tracking-tight">
                {kit.name}
              </h3>
              {kit.badge && (
                <p className="mt-1 inline-block rounded bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-500 dark:text-amber-300">
                  {kit.badge}
                </p>
              )}

              {kit.items && (
                <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-h-64 overflow-y-auto pr-1">
                  {kit.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {kit.categories && (
                <div className="mt-4 space-y-3 max-h-72 overflow-y-auto pr-1">
                  {kit.categories.map((cat) => (
                    <div key={cat.label}>
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-500 dark:text-cyan-300">
                        {cat.label}
                      </p>
                      <ul className="mt-1 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {cat.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-500 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => onBuy(kit.name, kit.priceRs)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition"
            >
              <ShoppingCart className="h-4 w-4" />
              Buy {kit.name} — Rs {kit.priceRs}
            </button>
          </div>
        ))}
      </div>

      {/* In-Game Money Store (25 Rs per 1 Million) */}
      <div className="mt-14 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/80 via-[#0a1022] to-slate-950 p-6 sm:p-8 text-white shadow-2xl">
        <div className="grid gap-8 md:grid-cols-2 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-bold text-cyan-300">
              <Coins className="h-4 w-4" />
              IN-GAME ECONOMY
            </div>
            <h3 className="mt-3 text-2xl sm:text-3xl font-black">
              Buy In-Game Money ({settings.moneyRateRsPerMil} Rs / 1 Million)
            </h3>
            <p className="mt-2 text-sm text-blue-100/80">
              Need coins for auctions, clan upgrades, or trading? Select how many millions you want and pay securely via QR.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[1, 2, 5, 10, 25, 50].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setMillions(preset)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    millions === preset
                      ? "bg-cyan-400 text-slate-950"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  {preset}M (Rs {preset * settings.moneyRateRsPerMil})
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-blue-400/30 bg-[#05070e]/80 p-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-blue-300">
              Amount (in Millions)
            </label>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="number"
                min={1}
                max={1000}
                value={millions}
                onChange={(e) => setMillions(Math.max(1, Number(e.target.value) || 1))}
                className="w-28 rounded-lg border border-blue-500/40 bg-[#0a1022] px-3 py-2 text-lg font-bold text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm font-semibold text-slate-300">
                Million Coins ={" "}
                <span className="text-2xl font-black text-cyan-300">
                  Rs {totalMoneyPrice}
                </span>
              </span>
            </div>

            <button
              onClick={() =>
                onBuy(`${millions}M In-Game Money`, totalMoneyPrice)
              }
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-500/30 transition"
            >
              <ShoppingCart className="h-4 w-4" />
              Buy {millions}M Coins — Rs {totalMoneyPrice}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
