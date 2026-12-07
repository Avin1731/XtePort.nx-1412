"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { guestbook } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { escapeHtml, sendEmail } from "@/lib/mail";
import { getSiteUrl } from "@/lib/site";

// --- PUBLIC: CREATE MESSAGE ---
export async function createGuestbookEntry(formData: FormData) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const message = formData.get("message") as string;
  const topic = formData.get("topic") as string; // 👇 Ambil topic dari form

  // Validasi simpel
  if (!message || message.trim().length === 0) return;

  await db.insert(guestbook).values({
    userId: session.user.id,
    message: message.slice(0, 500), // Limit 500 karakter
    topic: topic || "General", // 👇 Simpan topic (Default: General jika kosong)
  });

  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  if (adminEmail && session.user.email !== adminEmail) {
    const senderLabel = session.user.name || session.user.email || "User";
    const safeMessage = escapeHtml(message.slice(0, 500)).replace(/\n/g, "<br>");
    const topicLabel = topic || "General";
    await sendEmail({
      fromName: "Guestbook A-1412",
      to: adminEmail,
      subject: `New Guestbook entry [${topicLabel}] from ${senderLabel}`,
      ...(session.user.email ? { replyTo: session.user.email } : {}),
      html: `
        <div style="font-family: sans-serif; line-height: 1.5; color: #222;">
          <p><strong>${escapeHtml(senderLabel)}</strong> posted in <strong>#${escapeHtml(topicLabel)}</strong>:</p>
          <blockquote style="background: #f4f4f5; padding: 12px 16px; border-radius: 8px; margin: 16px 0;">
            ${safeMessage}
          </blockquote>
          <p><a href="${getSiteUrl()}/dashboard/guestbook">Review in Admin Dashboard</a></p>
        </div>
      `,
    }).catch((err) => console.error("Admin guestbook email failed:", err));
  }

  revalidatePath("/guestbook");
  revalidatePath("/dashboard/guestbook");
}