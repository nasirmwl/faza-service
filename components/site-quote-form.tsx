import { getContent } from "@/lib/content";
import { QuoteForm } from "./quote-form";

export async function SiteQuoteForm({ compact, glass }: { compact?: boolean; glass?: boolean }) {
  const { services, plans, settings } = await getContent();

  return (
    <QuoteForm
      compact={compact}
      glass={glass}
      quoteEmail={settings.quoteEmail}
      services={services.items.map(({ slug, title }) => ({ slug, title }))}
      plans={plans.items.map(({ name, price, unit }) => ({ name, price, unit }))}
    />
  );
}
