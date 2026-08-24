import { site } from "@/lib/site";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    phone?: string;
    service?: string;
    plan?: string;
    message?: string;
  };

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !message) {
    return Response.json({ ok: false, error: "Please fill in name, email, and project details." }, { status: 400 });
  }

  const payload = {
    _subject: `Faza Service quote request from ${name}`,
    _template: "table",
    _captcha: "false",
    name,
    email,
    phone: body.phone?.trim() ?? "",
    service: body.service ?? "",
    plan: body.plan || "Custom quote",
    message,
  };

  const response = await fetch(`https://formsubmit.co/ajax/${site.quoteEmail}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return Response.json(
      { ok: false, error: "Could not send your request. Please try again or email us directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
