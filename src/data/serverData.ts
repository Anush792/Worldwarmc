export interface KitCategory {
  label: string;
  items: string[];
}

export interface Kit {
  id: string;
  name: string;
  tier: string;
  badge?: string;
  priceRs: number;
  accent: string;
  items?: string[];
  categories?: KitCategory[];
}

export interface LeaderboardPlayer {
  id: string;
  name: string;
  avatar: string;
  discord: string;
  statLabel: string;
  statValue: string;
  numericValue: number;
}

export interface LeaderboardData {
  highestKills: LeaderboardPlayer[];
  richestPlayers: LeaderboardPlayer[];
  deadliestPlayers: LeaderboardPlayer[];
}

export interface ServerRule {
  id: string;
  title: string;
  description: string;
  severity: "Core" | "PvP" | "Economy" | "Chat";
}

export interface ServerEvent {
  id: string;
  title: string;
  date: string;
  reward: string;
  status: "Live" | "Upcoming" | "Weekly";
  description: string;
}

export interface PaymentOrder {
  id: string;
  playerName: string;
  discordTag: string;
  itemName: string;
  amountRs: number;
  txnNote: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: string;
}

export interface ServerSettings {
  serverName: string;
  serverIp: string;
  adminName: string;
  discordUrl: string;
  youtubeUrl: string;
  moneyRateRsPerMil: number;
  adminEmail: string;
  qrPaymentLabel: string;
  qrPaymentId: string;
  receiverName: string;
  qrImageUrl: string;
  paymentInstructions: string;
}

export const DEFAULT_SETTINGS: ServerSettings = {
  serverName: "WorldWarMC",
  serverIp: "play.worldwarmc.net",
  adminName: "Eggchan",
  discordUrl: "https://discord.gg/naQVMtMDM",
  youtubeUrl: "https://youtube.com/@eggchan_officialll?si=lHJuXrNToH6AYcHa?sub_confirmation=1",
  moneyRateRsPerMil: 25,
  adminEmail: "eggchan@worldwarmc.net",
  qrPaymentLabel: "WorldWarMC Official Store (eSewa / Khalti / UPI)",
  qrPaymentId: "worldwarmc-pay@eggchan",
  receiverName: "Eggchan",
  qrImageUrl: "",
  paymentInstructions:
    "Scan the QR with eSewa, Khalti, or Bank app and enter your Transaction Ref below.",
};

export const DEFAULT_KITS: Kit[] = [
  {
    id: "starter",
    name: "STARTER KIT",
    tier: "Beginner",
    priceRs: 50,
    accent: "from-slate-600 to-blue-600",
    items: [
      "Full Iron Armor (Protection II)",
      "Iron Sword (Sharpness II)",
      "Iron Pickaxe (Efficiency II)",
      "Iron Axe",
      "Iron Shovel",
      "32 Cooked Beef",
      "16 Golden Apples",
      "16 Torches",
      "1 Shield",
      "1 Water Bucket",
    ],
  },
  {
    id: "vip",
    name: "VIP KIT",
    tier: "Advanced",
    priceRs: 150,
    accent: "from-blue-600 to-cyan-500",
    items: [
      "Full Diamond Armor (Protection II)",
      "Diamond Sword (Sharpness III)",
      "Diamond Pickaxe (Efficiency III, Unbreaking II)",
      "Diamond Axe",
      "Diamond Shovel",
      "2 Totems of Undying",
      "16 Golden Apples",
      "1 Enchanted Golden Apple",
      "32 Ender Pearls",
      "32 Golden Carrots",
    ],
  },
  {
    id: "hero",
    name: "HERO KIT",
    tier: "Premium",
    priceRs: 300,
    accent: "from-indigo-600 to-blue-500",
    items: [
      "Full Diamond Armor (Protection III)",
      "Diamond Sword (Sharpness IV, Fire Aspect II, Unbreaking III)",
      "Diamond Pickaxe (Efficiency IV, Fortune III, Unbreaking III)",
      "Diamond Axe (Sharpness III)",
      "Diamond Shovel (Efficiency IV)",
      "3 Totems of Undying",
      "32 Golden Apples",
      "2 Enchanted Golden Apples",
      "48 Ender Pearls",
      "64 Golden Carrots",
      "1 Ender Chest",
    ],
  },
  {
    id: "legend",
    name: "LEGEND KIT",
    tier: "Elite",
    priceRs: 500,
    accent: "from-blue-700 to-sky-400",
    items: [
      "Full Netherite Armor (Protection IV, Unbreaking III)",
      "Netherite Sword (Sharpness V, Fire Aspect II, Looting III)",
      "Netherite Pickaxe (Efficiency V, Fortune III, Unbreaking III, Mending)",
      "Netherite Axe (Sharpness V, Efficiency V)",
      "Netherite Shovel (Efficiency V)",
      "Netherite Spear (Lunge III, Sharpness V, Unbreaking III, Mending)",
      "5 Totems of Undying",
      "48 Golden Apples",
      "4 Enchanted Golden Apples",
      "64 Ender Pearls",
      "2 Ender Chests",
      "1 Trident (Loyalty III, Unbreaking III)",
    ],
  },
  {
    id: "titan",
    name: "TITAN KIT",
    tier: "Mythic",
    priceRs: 800,
    accent: "from-cyan-500 to-blue-700",
    items: [
      "Full Netherite Armor (Protection IV, Unbreaking III, Mending)",
      "Netherite Sword (Sharpness V, Looting III, Fire Aspect II)",
      "Netherite Pickaxe (Efficiency V, Fortune III, Mending)",
      "Netherite Axe (Sharpness V)",
      "Netherite Spear (Lunge III, Sharpness V, Mending)",
      "Mace (Density V, Wind Burst III, Unbreaking III, Mending)",
      "8 Totems of Undying",
      "64 Golden Apples",
      "6 Enchanted Golden Apples",
      "64 Ender Pearls",
      "2 Tridents (Riptide III and Loyalty III)",
      "2 Shulker Boxes",
      "1 Beacon",
      "1 Nether Star",
    ],
  },
  {
    id: "god",
    name: "GOD KIT",
    tier: "Ultimate",
    badge: "Exclusive Elytra",
    priceRs: 1200,
    accent: "from-sky-400 via-blue-600 to-indigo-700",
    categories: [
      {
        label: "Armor and equipment",
        items: [
          "Full Netherite Armor (Protection IV, Unbreaking III, Mending)",
          "Elytra (Unbreaking III, Mending)",
          "Netherite Sword (Sharpness V, Looting III, Fire Aspect II, Unbreaking III, Mending)",
          "Netherite Pickaxe (Efficiency V, Fortune III, Unbreaking III, Mending)",
          "Netherite Axe (Sharpness V, Efficiency V, Unbreaking III)",
          "Netherite Shovel (Efficiency V, Unbreaking III)",
          "Netherite Spear (Lunge III, Sharpness V, Unbreaking III, Mending)",
          "Mace (Density V, Wind Burst III, Unbreaking III, Mending)",
          "Shield (Unbreaking III, Mending)",
        ],
      },
      {
        label: "Combat supplies",
        items: [
          "16 Totems of Undying",
          "64 Golden Apples",
          "16 Enchanted Golden Apples",
          "64 Ender Pearls",
          "64 Firework Rockets (Flight Duration III)",
          "2 Tridents (Loyalty III and Riptide III)",
          "Bow (Power V, Flame, Infinity, Unbreaking III)",
          "Crossbow (Quick Charge III, Multishot)",
        ],
      },
      {
        label: "Extra items",
        items: [
          "4 Shulker Boxes",
          "1 Ender Chest",
          "1 Beacon",
          "1 Nether Star",
          "64 Golden Carrots",
          "32 Experience Bottles",
          "1 Anvil",
        ],
      },
    ],
  },
];

export const DEFAULT_LEADERBOARD: LeaderboardData = {
  highestKills: [
    {
      id: "hk1",
      name: "Eggchan",
      avatar: "/images/eggchan-mascot.png",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "Kills",
      statValue: "1,482 Kills",
      numericValue: 1482,
    },
    {
      id: "hk2",
      name: "ShadowBlaze_NP",
      avatar: "https://mc-heads.net/avatar/MHF_Blaze/100",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "Kills",
      statValue: "1,210 Kills",
      numericValue: 1210,
    },
    {
      id: "hk3",
      name: "NetherValkyrie",
      avatar: "https://mc-heads.net/avatar/MHF_Enderman/100",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "Kills",
      statValue: "986 Kills",
      numericValue: 986,
    },
  ],
  richestPlayers: [
    {
      id: "rp1",
      name: "CobaltKing",
      avatar: "https://mc-heads.net/avatar/MHF_Steve/100",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "Balance",
      statValue: "420M Coins",
      numericValue: 420,
    },
    {
      id: "rp2",
      name: "Eggchan",
      avatar: "/images/eggchan-mascot.png",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "Balance",
      statValue: "350M Coins",
      numericValue: 350,
    },
    {
      id: "rp3",
      name: "EmeraldBaron",
      avatar: "https://mc-heads.net/avatar/MHF_Villager/100",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "Balance",
      statValue: "215M Coins",
      numericValue: 215,
    },
  ],
  deadliestPlayers: [
    {
      id: "dp1",
      name: "MaceReaper",
      avatar: "https://mc-heads.net/avatar/MHF_Wither/100",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "K/D Ratio",
      statValue: "14.8 KDR",
      numericValue: 14.8,
    },
    {
      id: "dp2",
      name: "SpearPhantom",
      avatar: "https://mc-heads.net/avatar/MHF_Skeleton/100",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "K/D Ratio",
      statValue: "11.4 KDR",
      numericValue: 11.4,
    },
    {
      id: "dp3",
      name: "FrostKnight",
      avatar: "https://mc-heads.net/avatar/MHF_Alex/100",
      discord: "https://discord.gg/naQVMtMDM",
      statLabel: "K/D Ratio",
      statValue: "9.7 KDR",
      numericValue: 9.7,
    },
  ],
};

export const DEFAULT_RULES: ServerRule[] = [
  {
    id: "r1",
    title: "No Hacked Clients or Unfair Macros",
    description: "KillAura, X-Ray, Fly, Speed, and auto-totem mods result in an immediate permanent ban.",
    severity: "Core",
  },
  {
    id: "r2",
    title: "Respect Players & Staff",
    description: "No hate speech, doxxing, or harassment in global chat or Discord. Admin Eggchan's decisions are final.",
    severity: "Chat",
  },
  {
    id: "r3",
    title: "Fair PvP & War Zones",
    description: "Combat logging during an active WorldWarMC duel or siege forfeits your inventory.",
    severity: "PvP",
  },
  {
    id: "r4",
    title: "No Scamming Store or In-Game Trades",
    description: "All Rs-to-Kit and Rs-to-Coins purchases must go through the official QR store.",
    severity: "Economy",
  },
];

export const DEFAULT_EVENTS: ServerEvent[] = [
  {
    id: "e1",
    title: "WorldWarMC Castle Siege",
    date: "Every Saturday • 7:00 PM NPT",
    reward: "TITAN KIT + 25M Coins",
    status: "Weekly",
    description: "Factions clash to capture and hold the Blue Citadel for 30 minutes.",
  },
  {
    id: "e2",
    title: "Eggchan's Nether Boss Raid",
    date: "Sunday • 6:00 PM NPT",
    reward: "GOD KIT Voucher + 50M Coins",
    status: "Upcoming",
    description: "Team up or betray rivals to land the final blow on the Armored Wither King.",
  },
  {
    id: "e3",
    title: "2x Kill & Coin Weekend",
    date: "Active Now",
    reward: "Double Kill Points & Drops",
    status: "Live",
    description: "Earn double leaderboard kill points and bonus coins in all war zones.",
  },
];
