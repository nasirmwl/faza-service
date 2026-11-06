"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { defaults } from "@/lib/content-defaults";
import { createSupabase, getAdmin } from "@/lib/supabase-server";

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

export async function signIn(_state: string, form: FormData) {
  const supabase = await createSupabase();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(form.get("email") ?? ""),
    password: String(form.get("password") ?? ""),
  });
  if (error) return "Wrong email or password.";
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSupabase();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveSection(key: string, data: Record<string, unknown>) {
  if (!(key in defaults)) return { error: "Unknown section." };

  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) return { error: "You don't have permission to edit." };

  const { error } = await supabase
    .schema("faza")
    .from("content")
    .upsert({ key, data, updated_at: new Date().toISOString() });
  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  return { error: null };
}

export async function uploadImage(form: FormData) {
  const file = form.get("file");
  if (!(file instanceof File)) return { error: "No file selected." };

  const extension = IMAGE_TYPES[file.type];
  if (!extension) return { error: "Use a JPG, PNG or WebP image." };
  if (file.size > MAX_IMAGE_BYTES) return { error: "Images must be 4 MB or smaller." };

  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) return { error: "You don't have permission to upload." };

  const path = `${Date.now()}-${crypto.randomUUID()}.${extension}`;
  const bucket = supabase.storage.from("faza-media");
  const { error } = await bucket.upload(path, file, { contentType: file.type });
  if (error) return { error: error.message };

  return { url: bucket.getPublicUrl(path).data.publicUrl };
}
