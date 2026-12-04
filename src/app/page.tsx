"use client";

import React, { useEffect, useState } from "react";
import {
  DEFAULT_EVENTS,
  DEFAULT_KITS,
  DEFAULT_LEADERBOARD,
  DEFAULT_RULES,
  DEFAULT_SETTINGS,
  Kit,
  LeaderboardData,
  PaymentOrder,
  ServerEvent,
  ServerRule,
  ServerSettings,
} from "@/data/serverData";
import {
  createOrderInFirestore,
  deleteOrderInFirestore,
  saveConfigDoc,
  subscribeServerState,
  updateOrderStatusInFirestore,
} from "@/lib/firebase";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import KitsStoreSection from "@/components/KitsStoreSection";
import LeaderboardSection from "@/components/LeaderboardSection";
import RulesEventsSection from "@/components/RulesEventsSection";
import AdminPanel from "@/components/AdminPanel";
import PaymentModal from "@/components/PaymentModal";
import ChatbotWidget from "@/components/ChatbotWidget";

export default function HomePage() {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState("home");

  const [settings, setSettings] = useState<ServerSettings>(DEFAULT_SETTINGS);
  const [kits, setKits] = useState<Kit[]>(DEFAULT_KITS);
  const [leaderboard, setLeaderboard] =
    useState<LeaderboardData>(DEFAULT_LEADERBOARD);
  const [rules, setRules] = useState<ServerRule[]>(DEFAULT_RULES);
  const [events, setEvents] = useState<ServerEvent[]>(DEFAULT_EVENTS);
  const [orders, setOrders] = useState<PaymentOrder[]>([]);
  const [checkoutItem, setCheckoutItem] = useState<{
    name: string;
    priceRs: number;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  useEffect(() => {
    const unsub = subscribeServerState({
      onKits: setKits,
      onLeaderboard: setLeaderboard,
      onRules: setRules,
      onEvents: setEvents,
      onOrders: setOrders,
      onSettings: setSettings,
    });
    return unsub;
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveTab(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleConfirmPayment = async (payload: {
    playerName: string;
    discordTag: string;
    itemName: string;
    amountRs: number;
    txnNote: string;
  }): Promise<string | null> => {
    let response: Response;
    try {
      response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, adminEmail: settings.adminEmail }),
      });
    } catch {
      return "Unable to send payment notice. Please try again.";
    }

    if (!response.ok) {
      const result = await response.json().catch(() => null);
      return typeof result?.error === "string"
        ? result.error
        : "Failed to send payment notice.";
    }

    const newOrder: Omit<PaymentOrder, "id"> = {
      ...payload,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    const id = await createOrderInFirestore(newOrder);
    setOrders((prev) => [{ id, ...newOrder }, ...prev]);
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        settings={settings}
        isDark={isDark}
        onToggleTheme={() => setIsDark((v) => !v)}
        activeTab={activeTab}
        onNavigate={handleNavigate}
        pendingOrdersCount={orders.filter((o) => o.status === "Pending").length}
      />

      <main className="flex-1">
        <HeroSection
          settings={settings}
          onExploreKits={() => handleNavigate("kits")}
        />
        <KitsStoreSection
          kits={kits}
          settings={settings}
          onBuy={(name, priceRs) => setCheckoutItem({ name, priceRs })}
        />
        <LeaderboardSection leaderboard={leaderboard} />
        <RulesEventsSection rules={rules} events={events} />
        <AdminPanel
          kits={kits}
          leaderboard={leaderboard}
          rules={rules}
          events={events}
          orders={orders}
          settings={settings}
          onUpdateKits={(next) => {
            setKits(next);
            saveConfigDoc("kits", { items: next });
          }}
          onUpdateLeaderboard={(next) => {
            setLeaderboard(next);
            saveConfigDoc("leaderboard", next);
          }}
          onUpdateRules={(next) => {
            setRules(next);
            saveConfigDoc("rules", { items: next });
          }}
          onUpdateEvents={(next) => {
            setEvents(next);
            saveConfigDoc("events", { items: next });
          }}
          onUpdateOrderStatus={(id, status) => {
            setOrders((prev) =>
              prev.map((o) => (o.id === id ? { ...o, status } : o))
            );
            updateOrderStatusInFirestore(id, status);
          }}
          onDeleteOrder={(id) => {
            setOrders((prev) => prev.filter((o) => o.id !== id));
            deleteOrderInFirestore(id);
          }}
          onUpdateSettings={async (next) => {
            setSettings(next);
            await saveConfigDoc("settings", next);
          }}
        />
      </main>

      <footer className="border-t border-blue-500/20 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} {settings.serverName} • Admin:{" "}
        {settings.adminName} • Built with Next.js, Tailwind CSS &amp; Firebase
      </footer>

      <PaymentModal
        item={checkoutItem}
        settings={settings}
        orders={orders}
        onClose={() => setCheckoutItem(null)}
        onConfirmPayment={handleConfirmPayment}
      />

      <ChatbotWidget
        settings={settings}
        kits={kits}
        leaderboard={leaderboard}
        rules={rules}
        events={events}
      />
    </div>
  );
}
