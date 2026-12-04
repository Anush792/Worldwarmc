"use client";

import React, { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Kit,
  LeaderboardData,
  LeaderboardPlayer,
  PaymentOrder,
  ServerEvent,
  ServerRule,
  ServerSettings,
} from "@/data/serverData";
import { Lock, Unlock, Trash2, Plus, Check, X } from "lucide-react";

interface AdminPanelProps {
  kits: Kit[];
  leaderboard: LeaderboardData;
  rules: ServerRule[];
  events: ServerEvent[];
  orders: PaymentOrder[];
  settings: ServerSettings;
  onUpdateKits: (kits: Kit[]) => void;
  onUpdateLeaderboard: (lb: LeaderboardData) => void;
  onUpdateRules: (rules: ServerRule[]) => void;
  onUpdateEvents: (events: ServerEvent[]) => void;
  onUpdateOrderStatus: (id: string, status: PaymentOrder["status"]) => void;
  onDeleteOrder: (id: string) => void;
  onUpdateSettings: (settings: ServerSettings) => Promise<void>;
}

export default function AdminPanel({
  kits,
  leaderboard,
  rules,
  events,
  orders,
  settings,
  onUpdateKits,
  onUpdateLeaderboard,
  onUpdateRules,
  onUpdateEvents,
  onUpdateOrderStatus,
  onDeleteOrder,
  onUpdateSettings,
}: AdminPanelProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<
    "orders" | "kits" | "leaderboard" | "rules" | "events" | "payment" | "settings"
  >("orders");
  const settingsRef = useRef(settings);
  const [paymentSaved, setPaymentSaved] = useState(false);
  const [settingsError, setSettingsError] = useState("");
  const [compressingQr, setCompressingQr] = useState(false);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  const persistSettings = async (nextSettings: ServerSettings) => {
    settingsRef.current = nextSettings;
    setPaymentSaved(false);
    setSettingsError("");
    try {
      await onUpdateSettings(nextSettings);
      return true;
    } catch {
      setSettingsError("Unable to save settings. Check the Firebase connection and try again.");
      return false;
    }
  };

  const updatePaymentSetting = <K extends keyof ServerSettings>(
    key: K,
    value: ServerSettings[K]
  ) => {
    void persistSettings({ ...settingsRef.current, [key]: value });
  };

  const handleQrImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    setSettingsError("");
    setPaymentSaved(false);
    setCompressingQr(true);
    const objectUrl = URL.createObjectURL(file);

    try {
      if (!file.type.startsWith("image/")) {
        throw new Error("Choose a valid image file.");
      }

      const image = new Image();
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Unable to read the selected image."));
        image.src = objectUrl;
      });

      const scale = Math.min(1, 400 / image.naturalWidth, 400 / image.naturalHeight);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Unable to process the selected image.");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const maxDataUrlLength = 200 * 1024;
      let dataUrl = canvas.toDataURL("image/png");
      if (dataUrl.length >= maxDataUrlLength) {
        const compressedImage = [0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2]
          .map((quality) => canvas.toDataURL("image/jpeg", quality))
          .find((candidate) => candidate.length < maxDataUrlLength);
        if (!compressedImage) {
          throw new Error("The QR image could not be compressed below 200 KB.");
        }
        dataUrl = compressedImage;
      }

      const saved = await persistSettings({
        ...settingsRef.current,
        qrImageUrl: dataUrl,
      });
      if (!saved) return;
    } catch (uploadError) {
      setSettingsError(
        uploadError instanceof Error
          ? uploadError.message
          : "Unable to process the selected image."
      );
    } finally {
      URL.revokeObjectURL(objectUrl);
      input.value = "";
      setCompressingQr(false);
    }
  };

  // Quick add states
  const [lbCategory, setLbCategory] =
    useState<keyof LeaderboardData>("highestKills");
  const [newPlayer, setNewPlayer] = useState({
    name: "",
    avatar: "/images/eggchan-mascot.png",
    discord: "https://discord.gg/naQVMtMDM",
    statValue: "",
  });

  const [newRule, setNewRule] = useState({
    title: "",
    description: "",
    severity: "Core" as ServerRule["severity"],
  });

  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    reward: "",
    status: "Upcoming" as ServerEvent["status"],
    description: "",
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "AurakoLora") {
      setUnlocked(true);
      setError("");
    } else {
      setError("Incorrect admin password.");
    }
  };

  if (!unlocked) {
    return (
      <section id="admin" className="mx-auto max-w-xl px-4 py-16 border-t border-blue-500/15">
        <div className="rounded-2xl border border-blue-500/30 bg-white dark:bg-[#0a1022] p-8 shadow-2xl text-center">
          <Lock className="mx-auto h-10 w-10 text-blue-500" />
          <h2 className="mt-3 text-2xl font-black">Admin Panel</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Enter the admin password to manage orders, kits, leaderboards, rules, and events.
          </p>
          <form onSubmit={handleLogin} className="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="flex-1 rounded-xl border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-2.5 text-sm font-bold text-white transition"
            >
              Unlock
            </button>
          </form>
          {error && <p className="mt-3 text-xs font-bold text-red-400">{error}</p>}
        </div>
      </section>
    );
  }

  return (
    <section id="admin" className="mx-auto max-w-7xl px-4 py-16 border-t border-blue-500/15">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Unlock className="h-6 w-6 text-emerald-400" />
          <h2 className="text-2xl sm:text-3xl font-black">
            WorldWarMC <span className="text-blue-500">Admin Panel</span>
          </h2>
        </div>
        <button
          onClick={() => {
            setUnlocked(false);
            setPassword("");
          }}
          className="rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-bold text-red-400 hover:bg-red-500/10"
        >
          Lock Panel
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            ["orders", `Notices (${orders.length})`],
            ["kits", "Kits"],
            ["leaderboard", "Leaderboard"],
            ["rules", "Rules"],
            ["events", "Events"],
            ["payment", "Payment QR"],
            ["settings", "Settings"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
              tab === id
                ? "bg-blue-600 text-white"
                : "bg-white dark:bg-[#0a1022] border border-blue-500/25 hover:border-blue-400"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-blue-500/25 bg-white dark:bg-[#0a1022] p-6 shadow-xl">
        {tab === "orders" && (
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold">QR Payment Notices</h3>
            {orders.length === 0 ? (
              <p className="text-sm text-slate-500">No payment notices yet.</p>
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-500/20 bg-slate-50 dark:bg-[#05070e] p-4"
                  >
                    <div>
                      <p className="font-bold text-sm">
                        {o.playerName} —{" "}
                        <span className="text-blue-400">{o.itemName}</span> (Rs{" "}
                        {o.amountRs})
                      </p>
                      <p className="text-xs text-slate-500">
                        Discord: {o.discordTag} • Note: {o.txnNote} •{" "}
                        {new Date(o.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          o.status === "Approved"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : o.status === "Rejected"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-amber-500/20 text-amber-400"
                        }`}
                      >
                        {o.status}
                      </span>
                      <button
                        onClick={() => onUpdateOrderStatus(o.id, "Approved")}
                        title="Approve"
                        className="rounded-lg bg-emerald-600/20 p-1.5 text-emerald-400 hover:bg-emerald-600/30"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onUpdateOrderStatus(o.id, "Rejected")}
                        title="Reject"
                        className="rounded-lg bg-red-600/20 p-1.5 text-red-400 hover:bg-red-600/30"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDeleteOrder(o.id)}
                        title="Delete"
                        className="rounded-lg bg-slate-500/20 p-1.5 text-slate-400 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "kits" && (
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold">Edit Kit Prices (Rs)</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {kits.map((kit) => (
                <div
                  key={kit.id}
                  className="rounded-xl border border-blue-500/20 bg-slate-50 dark:bg-[#05070e] p-4 space-y-2"
                >
                  <p className="font-bold text-sm">
                    {kit.name}{" "}
                    <span className="text-xs text-blue-400">({kit.tier})</span>
                  </p>
                  <label className="block text-xs text-slate-500">Price (Rs)</label>
                  <input
                    type="number"
                    value={kit.priceRs}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 0;
                      onUpdateKits(
                        kits.map((k) =>
                          k.id === kit.id ? { ...k, priceRs: val } : k
                        )
                      );
                    }}
                    className="w-full rounded-lg border border-blue-500/30 bg-white dark:bg-[#0a1022] px-3 py-1.5 text-sm font-bold"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "leaderboard" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ["highestKills", "Highest Kills"],
                  ["richestPlayers", "Richest Players"],
                  ["deadliestPlayers", "Deadliest Players"],
                ] as const
              ).map(([cat, label]) => (
                <button
                  key={cat}
                  onClick={() => setLbCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    lbCategory === cat
                      ? "bg-blue-600 text-white"
                      : "bg-blue-500/10 text-blue-400"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-4">
              <input
                placeholder="Player Name"
                value={newPlayer.name}
                onChange={(e) =>
                  setNewPlayer({ ...newPlayer, name: e.target.value })
                }
                className="rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
              />
              <input
                placeholder="Avatar URL"
                value={newPlayer.avatar}
                onChange={(e) =>
                  setNewPlayer({ ...newPlayer, avatar: e.target.value })
                }
                className="rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
              />
              <input
                placeholder="Stat (e.g. 1,500 Kills)"
                value={newPlayer.statValue}
                onChange={(e) =>
                  setNewPlayer({ ...newPlayer, statValue: e.target.value })
                }
                className="rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
              />
              <button
                onClick={() => {
                  if (!newPlayer.name.trim()) return;
                  const entry: LeaderboardPlayer = {
                    id: `p-${Date.now()}`,
                    name: newPlayer.name.trim(),
                    avatar: newPlayer.avatar || "/images/eggchan-mascot.png",
                    discord: newPlayer.discord || settings.discordUrl,
                    statLabel: lbCategory,
                    statValue: newPlayer.statValue || "0",
                    numericValue: parseFloat(newPlayer.statValue) || 0,
                  };
                  onUpdateLeaderboard({
                    ...leaderboard,
                    [lbCategory]: [entry, ...leaderboard[lbCategory]],
                  });
                  setNewPlayer({
                    name: "",
                    avatar: "/images/eggchan-mascot.png",
                    discord: settings.discordUrl,
                    statValue: "",
                  });
                }}
                className="flex items-center justify-center gap-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white"
              >
                <Plus className="h-4 w-4" /> Add Player
              </button>
            </div>

            <div className="space-y-2">
              {leaderboard[lbCategory].map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-blue-500/20 bg-slate-50 dark:bg-[#05070e] p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.avatar}
                      alt={p.name}
                      className="h-8 w-8 rounded object-cover"
                    />
                    <span className="font-bold text-sm">{p.name}</span>
                    <span className="text-xs text-blue-400">{p.statValue}</span>
                  </div>
                  <button
                    onClick={() =>
                      onUpdateLeaderboard({
                        ...leaderboard,
                        [lbCategory]: leaderboard[lbCategory].filter(
                          (x) => x.id !== p.id
                        ),
                      })
                    }
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "rules" && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                placeholder="Rule title"
                value={newRule.title}
                onChange={(e) =>
                  setNewRule({ ...newRule, title: e.target.value })
                }
                className="rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
              />
              <input
                placeholder="Rule description"
                value={newRule.description}
                onChange={(e) =>
                  setNewRule({ ...newRule, description: e.target.value })
                }
                className="rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
              />
              <button
                onClick={() => {
                  if (!newRule.title.trim()) return;
                  onUpdateRules([
                    ...rules,
                    { id: `r-${Date.now()}`, ...newRule },
                  ]);
                  setNewRule({ title: "", description: "", severity: "Core" });
                }}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white"
              >
                Add Rule
              </button>
            </div>
            {rules.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl border border-blue-500/20 bg-slate-50 dark:bg-[#05070e] p-3"
              >
                <div>
                  <p className="font-bold text-sm">{r.title}</p>
                  <p className="text-xs text-slate-500">{r.description}</p>
                </div>
                <button
                  onClick={() =>
                    onUpdateRules(rules.filter((x) => x.id !== r.id))
                  }
                  className="text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "events" && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-4">
              <input
                placeholder="Event title"
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
                className="rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
              />
              <input
                placeholder="Date/Time"
                value={newEvent.date}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, date: e.target.value })
                }
                className="rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
              />
              <input
                placeholder="Reward"
                value={newEvent.reward}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, reward: e.target.value })
                }
                className="rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
              />
              <button
                onClick={() => {
                  if (!newEvent.title.trim()) return;
                  onUpdateEvents([
                    ...events,
                    { id: `e-${Date.now()}`, ...newEvent },
                  ]);
                  setNewEvent({
                    title: "",
                    date: "",
                    reward: "",
                    status: "Upcoming",
                    description: "",
                  });
                }}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white"
              >
                Add Event
              </button>
            </div>
            {events.map((ev) => (
              <div
                key={ev.id}
                className="flex items-center justify-between rounded-xl border border-blue-500/20 bg-slate-50 dark:bg-[#05070e] p-3"
              >
                <div>
                  <p className="font-bold text-sm">
                    {ev.title} ({ev.date})
                  </p>
                  <p className="text-xs text-blue-400">Reward: {ev.reward}</p>
                </div>
                <button
                  onClick={() =>
                    onUpdateEvents(events.filter((x) => x.id !== ev.id))
                  }
                  className="text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "payment" && (
          <div className="space-y-5">
            <h3 className="text-lg font-extrabold">Payment System Settings</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold mb-1">Receiver Name</label>
                <input
                  value={settings.receiverName}
                  onChange={(e) =>
                    updatePaymentSetting("receiverName", e.target.value)
                  }
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  Payment Method / Label
                </label>
                <input
                  value={settings.qrPaymentLabel}
                  onChange={(e) =>
                    updatePaymentSetting("qrPaymentLabel", e.target.value)
                  }
                  placeholder="eSewa / Khalti / UPI"
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">
                  Payment ID / Phone / Account
                </label>
                <input
                  value={settings.qrPaymentId}
                  onChange={(e) =>
                    updatePaymentSetting("qrPaymentId", e.target.value)
                  }
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">
                  Payment Instructions
                </label>
                <textarea
                  value={settings.paymentInstructions}
                  onChange={(e) =>
                    updatePaymentSetting("paymentInstructions", e.target.value)
                  }
                  rows={3}
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2 space-y-3">
                <label className="block text-xs font-bold">Custom QR Image</label>
                <input
                  type="text"
                  value={settings.qrImageUrl}
                  onChange={(e) =>
                    updatePaymentSetting("qrImageUrl", e.target.value)
                  }
                  placeholder="Image URL or data URL"
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    disabled={compressingQr}
                    onChange={handleQrImageUpload}
                    className="block w-full text-sm text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-blue-500 disabled:opacity-50"
                  />
                  <button
                    type="button"
                    disabled={!settings.qrImageUrl || compressingQr}
                    onClick={() => updatePaymentSetting("qrImageUrl", "")}
                    className="rounded-lg border border-red-500/40 px-3 py-2 text-xs font-bold text-red-400 hover:bg-red-500/10 disabled:opacity-50"
                  >
                    Remove Custom QR
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  Uploaded images are resized to at most 400 × 400 and compressed below 200 KB.
                </p>
                <div className="flex min-h-48 items-center justify-center rounded-xl border border-blue-500/20 bg-white p-4 dark:bg-[#05070e]">
                  {settings.qrImageUrl ? (
                    <img
                      src={settings.qrImageUrl}
                      alt="Payment QR preview"
                      className="h-44 w-44 rounded-lg object-contain"
                    />
                  ) : (
                    <QRCodeSVG
                      value={`WORLDWARMC|PAY:${settings.qrPaymentId}`}
                      size={176}
                    />
                  )}
                </div>
              </div>
            </div>

            {settingsError && (
              <p role="alert" className="text-sm text-red-400">
                {settingsError}
              </p>
            )}
            <button
              type="button"
              disabled={compressingQr}
              onClick={async () => {
                if (await persistSettings(settingsRef.current)) setPaymentSaved(true);
              }}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-500 disabled:opacity-50"
            >
              {paymentSaved ? "Saved!" : "Save Payment Settings"}
            </button>
          </div>
        )}

        {tab === "settings" && (
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["serverIp", "Server IP"],
                ["adminEmail", "Admin Notification Email"],
                ["discordUrl", "Discord Link"],
                ["youtubeUrl", "YouTube Link"],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="block text-xs font-bold mb-1">{label}</label>
                <input
                  value={settings[key]}
                  onChange={(e) =>
                    void persistSettings({
                      ...settingsRef.current,
                      [key]: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm"
                />
              </div>
            ))}
            {settingsError && (
              <p role="alert" className="text-sm text-red-400 sm:col-span-2">
                {settingsError}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
