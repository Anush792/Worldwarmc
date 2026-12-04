import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getFirestore,
  collection,
  doc,
  onSnapshot,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  Firestore,
} from "firebase/firestore";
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

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.apiKey !== "your_api_key"
);

let db: Firestore | null = null;
if (isFirebaseConfigured) {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { db };

export function subscribeServerState(callbacks: {
  onKits: (kits: Kit[]) => void;
  onLeaderboard: (lb: LeaderboardData) => void;
  onRules: (rules: ServerRule[]) => void;
  onEvents: (events: ServerEvent[]) => void;
  onOrders: (orders: PaymentOrder[]) => void;
  onSettings: (settings: ServerSettings) => void;
}) {
  if (!db) {
    callbacks.onKits(DEFAULT_KITS);
    callbacks.onLeaderboard(DEFAULT_LEADERBOARD);
    callbacks.onRules(DEFAULT_RULES);
    callbacks.onEvents(DEFAULT_EVENTS);
    callbacks.onSettings(DEFAULT_SETTINGS);
    return () => {};
  }

  const unsubSettings = onSnapshot(doc(db, "config", "settings"), (snap) => {
    if (snap.exists()) {
      callbacks.onSettings({ ...DEFAULT_SETTINGS, ...snap.data() } as ServerSettings);
    }
    else callbacks.onSettings(DEFAULT_SETTINGS);
  });

  const unsubKits = onSnapshot(doc(db, "config", "kits"), (snap) => {
    if (snap.exists() && Array.isArray(snap.data().items)) {
      callbacks.onKits(snap.data().items as Kit[]);
    } else {
      callbacks.onKits(DEFAULT_KITS);
    }
  });

  const unsubLb = onSnapshot(doc(db, "config", "leaderboard"), (snap) => {
    if (snap.exists()) callbacks.onLeaderboard(snap.data() as LeaderboardData);
    else callbacks.onLeaderboard(DEFAULT_LEADERBOARD);
  });

  const unsubRules = onSnapshot(doc(db, "config", "rules"), (snap) => {
    if (snap.exists() && Array.isArray(snap.data().items)) {
      callbacks.onRules(snap.data().items as ServerRule[]);
    } else {
      callbacks.onRules(DEFAULT_RULES);
    }
  });

  const unsubEvents = onSnapshot(doc(db, "config", "events"), (snap) => {
    if (snap.exists() && Array.isArray(snap.data().items)) {
      callbacks.onEvents(snap.data().items as ServerEvent[]);
    } else {
      callbacks.onEvents(DEFAULT_EVENTS);
    }
  });

  const unsubOrders = onSnapshot(
    query(collection(db, "orders"), orderBy("createdAt", "desc")),
    (snap) => {
      const list: PaymentOrder[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<PaymentOrder, "id">),
      }));
      callbacks.onOrders(list);
    }
  );

  return () => {
    unsubSettings();
    unsubKits();
    unsubLb();
    unsubRules();
    unsubEvents();
    unsubOrders();
  };
}

export async function saveConfigDoc(key: string, data: unknown) {
  if (!db) return;
  await setDoc(doc(db, "config", key), data as Record<string, unknown>, { merge: true });
}

export async function createOrderInFirestore(order: Omit<PaymentOrder, "id">) {
  if (!db) return `local-${Date.now()}`;
  const ref = await addDoc(collection(db, "orders"), order);
  return ref.id;
}

export async function updateOrderStatusInFirestore(
  id: string,
  status: PaymentOrder["status"]
) {
  if (!db) return;
  await updateDoc(doc(db, "orders", id), { status });
}

export async function deleteOrderInFirestore(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, "orders", id));
}
