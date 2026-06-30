import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Todos os campos são obrigatórios." }, { status: 400 });
  }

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
