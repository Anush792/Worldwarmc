import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_NOTICES_PER_WINDOW = 2;
const requestsByIp = new Map<string, number[]>();

export async function POST(req: Request) {
  const now = Date.now();
  requestsByIp.forEach((timestamps, ip) => {
    const activeTimestamps = timestamps.filter(
      (timestamp: number) => now - timestamp < RATE_LIMIT_WINDOW_MS
    );
    if (activeTimestamps.length) requestsByIp.set(ip, activeTimestamps);
    else requestsByIp.delete(ip);
  });

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const requestTimestamps = requestsByIp.get(ip) || [];
  if (requestTimestamps.length >= MAX_NOTICES_PER_WINDOW) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many payment notices. Please wait 10 minutes before trying again.",
      },
      { status: 429 }
    );
  }
  requestsByIp.set(ip, [...requestTimestamps, now]);

  try {
    const body = await req.json();
    const { playerName, discordTag, itemName, amountRs, txnNote, adminEmail } = body;

    if (
      typeof playerName !== "string" ||
      !/^[a-zA-Z0-9_]{3,16}$/.test(playerName)
    ) {
      return NextResponse.json(
        { ok: false, error: "Player name must be 3-16 letters, numbers, or underscores." },
        { status: 400 }
      );
    }

    if (typeof txnNote !== "string" || txnNote.trim().length < 4) {
      return NextResponse.json(
        { ok: false, error: "Transaction reference must be at least 4 characters." },
        { status: 400 }
      );
    }

    if (
      typeof amountRs !== "number" ||
      !Number.isFinite(amountRs) ||
      amountRs <= 0
    ) {
      return NextResponse.json(
        { ok: false, error: "Amount must be greater than zero." },
        { status: 400 }
      );
    }

    const targetEmail = adminEmail || process.env.ADMIN_NOTIFY_EMAIL;

    if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      targetEmail
    ) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: true,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"WorldWarMC Store" <${process.env.SMTP_USER}>`,
        to: targetEmail,
        subject: `[WorldWarMC Payment Notice] ${itemName} — Rs ${amountRs} by ${playerName}`,
        html: `
          <h2>New WorldWarMC Store Payment Notice</h2>
          <p><strong>Player IGN:</strong> ${playerName}</p>
          <p><strong>Discord:</strong> ${discordTag}</p>
          <p><strong>Item:</strong> ${itemName}</p>
          <p><strong>Amount Paid:</strong> Rs ${amountRs}</p>
          <p><strong>Transaction / Note:</strong> ${txnNote || "N/A"}</p>
          <p>Review and approve this order in the WorldWarMC Admin Panel.</p>
        `,
      });

      return NextResponse.json({ ok: true, emailed: true });
    }

    return NextResponse.json({
      ok: true,
      emailed: false,
      message: "Logged to Admin Panel (configure SMTP_* env vars to enable email delivery).",
    });
  } catch (err) {
    console.error("Notify API error:", err);
    return NextResponse.json({ ok: false, error: "Failed to send notice" }, { status: 500 });
  }
}
