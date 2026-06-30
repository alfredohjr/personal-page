import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

// Rate limiter: máximo 3 envios por IP a cada 10 minutos
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 3;
const ipMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipMap.get(ip);

  if (!entry || now > entry.resetAt) {
    ipMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS) return true;

  entry.count++;
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Muitas tentativas. Aguarde alguns minutos e tente novamente." },
      { status: 429 }
    );
  }

  const { name, email, message, website } = await req.json();

  // Honeypot: campo oculto preenchido por bots
  if (website) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Todos os campos são obrigatórios." }, { status: 400 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: "Site Pessoal <contato@alfredohjr.dev>",
    to: process.env.CONTACT_EMAIL ?? "alfredojrgasper@gmail.com",
    replyTo: email,
    subject: `[Site] Mensagem de ${name}`,
    html: `
      <p><strong>Nome:</strong> ${name}</p>
      <p><strong>E-mail:</strong> ${email}</p>
      <hr />
      <p>${message.replace(/\n/g, "<br/>")}</p>
    `,
  });

  if (error) {
    return NextResponse.json({ error: "Erro ao enviar mensagem. Tente novamente." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
