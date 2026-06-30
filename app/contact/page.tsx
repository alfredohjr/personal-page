export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 w-full text-center">
      <h1 className="text-4xl font-bold mb-6 tracking-tight">Entre em Contato</h1>
      <p className="text-muted text-lg mb-12">
        Tem um projeto em mente ou quer conversar sobre desenvolvimento web? Me manda uma mensagem!
      </p>

      <form className="space-y-6 max-w-md mx-auto text-left">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2">Nome</label>
          <input
            type="text"
            id="name"
            className="w-full px-4 py-3 bg-muted/10 border border-muted/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
            placeholder="João Silva"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">E-mail</label>
          <input
            type="email"
            id="email"
            className="w-full px-4 py-3 bg-muted/10 border border-muted/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
            placeholder="joao@exemplo.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2">Mensagem</label>
          <textarea
            id="message"
            rows={5}
            className="w-full px-4 py-3 bg-muted/10 border border-muted/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
            placeholder="Olá Alfredo, gostaria de conversar sobre..."
          ></textarea>
        </div>
        <button
          type="button"
          className="w-full py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
        >
          Enviar Mensagem
        </button>
      </form>
    </div>
  );
}
