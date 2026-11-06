import Link from "next/link";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui";
import { ContentEditor } from "@/components/admin-editor";
import { defaults, sectionLabels, type SectionKey } from "@/lib/content-defaults";
import { getAdmin, hasSupabaseEnv } from "@/lib/supabase-server";
import { signOut } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string }>;
}) {
  if (!hasSupabaseEnv()) {
    return <Container>Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY to use the admin panel.</Container>;
  }

  const { supabase, user, isAdmin } = await getAdmin();
  if (!user) redirect("/admin/login");

  const signOutButton = (
    <form action={signOut}>
      <button type="submit" className="text-sm font-bold text-blue hover:underline">
        Sign out
      </button>
    </form>
  );

  if (!isAdmin) {
    return (
      <Container>
        <p className="mb-4">This account doesn&apos;t have admin access.</p>
        {signOutButton}
      </Container>
    );
  }

  const { section } = await searchParams;
  const key = (section && section in defaults ? section : "home") as SectionKey;

  const { data: row } = await supabase
    .schema("faza")
    .from("content")
    .select("data")
    .eq("key", key)
    .maybeSingle();
  const data = { ...defaults[key], ...row?.data } as Record<string, unknown>;

  return (
    <Container className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="space-y-1 lg:sticky lg:top-28 lg:self-start">
        {(Object.keys(sectionLabels) as SectionKey[]).map((item) => (
          <Link
            key={item}
            href={`/admin?section=${item}`}
            className={`block rounded-xl px-4 py-2.5 text-[15px] font-bold ${
              item === key ? "bg-navy text-white" : "text-ink hover:bg-white"
            }`}
          >
            {sectionLabels[item]}
          </Link>
        ))}
        <div className="px-4 pt-4">{signOutButton}</div>
      </aside>
      <div className="min-w-0">
        <h1 className="mb-6 text-3xl font-extrabold">{sectionLabels[key]}</h1>
        <ContentEditor key={key} sectionKey={key} initial={data} />
      </div>
    </Container>
  );
}
