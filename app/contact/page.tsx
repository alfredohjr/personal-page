"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setStatus("error");
      setErrorMsg(data.error ?? "Erro inesperado.");
      return;
    }

    setStatus("success");
    setForm({ name: "", email: "", message: "", website: "" });
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-24 w-full text-center">
      <h1 className="text-4xl font-bold mb-6 tracking-tight">Entre em Contato</h1>
      <p className="text-muted text-lg mb-12">
        Tem um projeto em mente ou quer trocar uma ideia? Me manda uma mensagem!
      </p>

      {status === "success" ? (
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400">
          <p className="text-xl font-semibold mb-2">Mensagem enviada!</p>
          <p className="text-sm">Obrigado pelo contato. Responderei em breve.</p>
          <button
            onClick={() => setStatus("idle")}
            className="mt-6 px-5 py-2 text-sm bg-green-500/20 rounded-full hover:bg-green-500/30 transition-colors"
          >
            Enviar outra mensagem
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto text-left">
          {/* Honeypot: invisível para humanos, bots preenchem */}
          <div aria-hidden="true" style={{ position: "absolute", opacity: 0, pointerEvents: "none", tabIndex: -1 }}>
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              name="website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              autoComplete="off"
              tabIndex={-1}
            />
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2">Nome</label>
            <input
              type="text"
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 bg-muted/10 border border-muted/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              placeholder="João Silva"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">E-mail</label>
            <input
              type="email"
              id="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 bg-muted/10 border border-muted/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              placeholder="joao@exemplo.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2">Mensagem</label>
            <textarea
              id="message"
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 bg-muted/10 border border-muted/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
              placeholder="Olá Alfredo, gostaria de conversar sobre..."
            ></textarea>
          </div>

          {status === "error" && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "loading" ? "Enviando..." : "Enviar Mensagem"}
          </button>
        </form>
      )}
    </div>
  );
}
