import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Alfredo - Portfólio",
  description: "Portfólio pessoal com blog, projetos e conquistas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="antialiased min-h-screen flex flex-col">
        <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="font-bold text-xl tracking-tight hover:text-primary transition-colors">
              Alfredo.
            </Link>
            <nav className="flex items-center space-x-8 text-sm font-medium">
              <Link href="/portfolios" className="hover:text-primary transition-colors">Portfólios</Link>
              <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Contato</Link>
              <Link href="/conquistas" className="hover:text-primary transition-colors">Conquistas</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <footer className="border-t border-muted/20 py-8 text-center text-sm text-muted">
          <p>© {new Date().getFullYear()} Alfredo. Todos os direitos reservados.</p>
        </footer>
      </body>
    </html>
  );
}
