import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { playerName, discordTag, itemName, amountRs, txnNote, adminEmail } = body;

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
