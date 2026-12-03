# WorldWarMC — Official Minecraft Server Website

Built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Firebase Firestore**.

## Features
- **Navbar & About Server**: Features Admin **Eggchan**, Discord (`https://discord.gg/naQVMtMDM`), YouTube, and Dark/Light theme toggle.
- **Homepage Media**: Full-screen looping video background (`eggchan_populated_village.mp4`), first section background (`eggchan-mascot.png`), and server logo (`worldwarmc-logo.jpg`).
- **Kits & In-Game Money Store**: All 6 kits (`STARTER`, `VIP`, `HERO`, `LEGEND`, `TITAN`, `GOD` with Exclusive Elytra) + In-Game Money calculator at **25 Rs per 1 Million**.
- **QR Payment & Instant Notices**: Clicking **Buy** opens a QR payment modal. Confirming payment writes a real-time order notice to Firebase Firestore (visible in the Admin Panel) and sends an email notification via `/api/notify`.
- **Dynamic Leaderboard**: Highest Kills, Richest Players, and Deadliest Players—each with player picture, name, stat, and Discord link.
- **Rules & Events**: Dynamic server rules and upcoming/live events.
- **Admin Panel** (Password: `AurakoLora`): Full CRUD for Kits, Leaderboard players, Rules, Events, Payment Notices, and Server/QR settings.
- **AI Chatbot**: Built-in WorldWarMC assistant using the mascot logo (`eggchan-mascot.png`), trained on all server kits, pricing, rules, events, and links.

## Quick Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.local.example` to `.env.local` and fill in your Firebase project credentials (enable **Cloud Firestore** in Firebase Console).
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.
