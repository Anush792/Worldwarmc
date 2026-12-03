"use client";

import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ServerSettings } from "@/data/serverData";
import { X, CheckCircle2, QrCode, Send } from "lucide-react";

interface PaymentModalProps {
  item: { name: string; priceRs: number } | null;
  settings: ServerSettings;
  onClose: () => void;
  onConfirmPayment: (payload: {
    playerName: string;
    discordTag: string;
    itemName: string;
    amountRs: number;
    txnNote: string;
  }) => Promise<void>;
}

export default function PaymentModal({
  item,
  settings,
  onClose,
  onConfirmPayment,
}: PaymentModalProps) {
  const [playerName, setPlayerName] = useState("");
  const [discordTag, setDiscordTag] = useState("");
  const [txnNote, setTxnNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!item) return null;

  const qrPayload = `WORLDWARMC|PAY:${settings.qrPaymentId}|ITEM:${item.name}|AMT:RS_${item.priceRs}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;
    setSubmitting(true);
    await onConfirmPayment({
      playerName: playerName.trim(),
      discordTag: discordTag.trim() || "Not provided",
      itemName: item.name,
      amountRs: item.priceRs,
      txnNote: txnNote.trim() || "QR Paid",
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-blue-500/40 bg-white dark:bg-[#0a1022] p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-blue-500/10 hover:text-blue-400"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
            <h3 className="text-xl font-extrabold">Payment Notice Sent!</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Your purchase of <strong>{item.name}</strong> (Rs {item.priceRs}) for{" "}
              <strong>{playerName}</strong> has been sent to the Admin Panel and{" "}
              <span className="text-blue-400">{settings.adminEmail}</span>.
            </p>
            <button
              onClick={onClose}
              className="mt-3 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-blue-500"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-extrabold">Scan QR to Pay</h3>
            </div>

            <div className="rounded-xl border border-blue-500/25 bg-blue-500/10 p-3 text-center">
              <p className="text-xs font-semibold text-blue-500 dark:text-blue-300">
                {settings.qrPaymentLabel}
              </p>
              <p className="text-lg font-black mt-0.5">
                {item.name} — <span className="text-cyan-400">Rs {item.priceRs}</span>
              </p>
              <div className="mx-auto mt-3 inline-block rounded-xl bg-white p-3 shadow">
                <QRCodeSVG value={qrPayload} size={150} />
              </div>
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                ID: {settings.qrPaymentId}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Minecraft Username (IGN) *
              </label>
              <input
                required
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="e.g. Steve_NP"
                className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Discord Tag</label>
                <input
                  value={discordTag}
                  onChange={(e) => setDiscordTag(e.target.value)}
                  placeholder="user#0000"
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Txn Ref / Note</label>
                <input
                  value={txnNote}
                  onChange={(e) => setTxnNote(e.target.value)}
                  placeholder="Last 4 digits"
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 py-3 text-sm font-bold text-white transition disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Sending Notice..." : "I Have Paid — Notify Admin"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
