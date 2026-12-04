"use client";

import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { PaymentOrder, ServerSettings } from "@/data/serverData";
import { X, CheckCircle2, QrCode, Send } from "lucide-react";

interface PaymentModalProps {
  item: { name: string; priceRs: number } | null;
  settings: ServerSettings;
  orders: PaymentOrder[];
  onClose: () => void;
  onConfirmPayment: (payload: {
    playerName: string;
    discordTag: string;
    itemName: string;
    amountRs: number;
    txnNote: string;
  }) => Promise<string | null>;
}

export default function PaymentModal({
  item,
  settings,
  orders,
  onClose,
  onConfirmPayment,
}: PaymentModalProps) {
  const [playerName, setPlayerName] = useState("");
  const [discordTag, setDiscordTag] = useState("");
  const [txnNote, setTxnNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!item) return null;

  const qrPayload = `WORLDWARMC|PAY:${settings.qrPaymentId}|ITEM:${item.name}|AMT:RS_${item.priceRs}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedPlayerName = playerName.trim();
    const normalizedTxnNote = txnNote.trim();

    if (!/^[a-zA-Z0-9_]{3,16}$/.test(normalizedPlayerName)) {
      setError("Player name must be 3-16 letters, numbers, or underscores.");
      return;
    }
    if (normalizedTxnNote.length < 4) {
      setError("Transaction reference must be at least 4 characters.");
      return;
    }

    try {
      const lastOrderAt = localStorage.getItem("wwmc_last_order_at");
      const lastOrderTimestamp = Number(lastOrderAt);
      if (
        lastOrderAt &&
        Number.isFinite(lastOrderTimestamp) &&
        Date.now() - lastOrderTimestamp < 5 * 60 * 1000
      ) {
        setError("Please wait 5 minutes before submitting another payment notice.");
        return;
      }
    } catch {
      // Continue if browser storage is unavailable.
    }

    const normalizedPlayerNameLower = normalizedPlayerName.toLowerCase();
    const pendingOrdersForPlayer = orders.filter(
      (order) =>
        order.status === "Pending" &&
        order.playerName.toLowerCase() === normalizedPlayerNameLower
    ).length;
    if (pendingOrdersForPlayer >= 2) {
      setError("You already have 2 pending orders for this player.");
      return;
    }

    const normalizedTxnNoteLower = normalizedTxnNote.toLowerCase();
    if (
      orders.some(
        (order) => order.txnNote.trim().toLowerCase() === normalizedTxnNoteLower
      )
    ) {
      setError("This transaction reference has already been submitted.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const result = await onConfirmPayment({
        playerName: normalizedPlayerName,
        discordTag: discordTag.trim() || "Not provided",
        itemName: item.name,
        amountRs: item.priceRs,
        txnNote: normalizedTxnNote,
      });
      if (result !== null) {
        setError(result);
        return;
      }

      try {
        localStorage.setItem("wwmc_last_order_at", String(Date.now()));
      } catch {
        // The payment notice and order have already succeeded.
      }
      setSubmitted(true);
    } catch {
      setError("Unable to submit payment notice. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-extrabold">Scan QR to Pay</h3>
            </div>

            <div className="rounded-xl border border-blue-500/25 bg-blue-500/10 p-3 text-center">
              <p className="text-xs font-semibold text-blue-500 dark:text-blue-300">
                {settings.qrPaymentLabel}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Receiver: {settings.receiverName}
              </p>
              <p className="text-lg font-black mt-0.5">
                {item.name} — <span className="text-cyan-400">Rs {item.priceRs}</span>
              </p>
              <div className="mx-auto mt-3 inline-block rounded-xl bg-white p-3 shadow">
                {settings.qrImageUrl ? (
                  <img
                    src={settings.qrImageUrl}
                    alt="Payment QR"
                    className="mx-auto h-44 w-44 rounded-lg object-contain"
                  />
                ) : (
                  <QRCodeSVG value={qrPayload} size={150} />
                )}
              </div>
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                ID: {settings.qrPaymentId}
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                {settings.paymentInstructions}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Minecraft Username (IGN) *
              </label>
              <input
                required
                value={playerName}
                onChange={(e) => {
                  setPlayerName(e.target.value);
                  setError(null);
                }}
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
                  required
                  minLength={4}
                  value={txnNote}
                  onChange={(e) => {
                    setTxnNote(e.target.value);
                    setError(null);
                  }}
                  placeholder="Last 4 digits"
                  className="w-full rounded-lg border border-blue-500/30 bg-slate-50 dark:bg-[#05070e] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-500">
                {error}
              </p>
            )}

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
