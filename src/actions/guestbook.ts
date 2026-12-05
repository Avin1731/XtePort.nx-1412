"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { guestbook } from "@/db/schema";
import { revalidatePath } from "next/cache";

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

  revalidatePath("/guestbook");
  revalidatePath("/dashboard/guestbook");
}