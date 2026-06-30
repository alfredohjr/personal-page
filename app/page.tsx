"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

// Dynamically import Canvas to avoid SSR issues with Three.js
const Canvas3D = dynamic(() => import("@/components/Canvas3D"), { ssr: false });

export default function Home() {
  return (
    <div className="relative flex-1 flex flex-col min-h-[calc(100vh-4rem)] items-center justify-end overflow-hidden pb-32 pt-24">
      {/* 3D Canvas acting as full viewport fixed background */}
      <Canvas3D />
      
      {/* Invisible spacer to allow scrolling past the full-screen 3D art */}
      <div className="h-screen w-full flex items-center justify-center">
        <span className="text-muted/50 text-sm tracking-widest uppercase animate-pulse absolute bottom-12">
          Scroll Down
        </span>
      </div>

      {/* HTML Interface revealed on scroll */}
      <div className="min-h-screen flex flex-col items-center justify-center relative z-10 w-full px-4 text-center pb-24">
        <div className="max-w-3xl mx-auto backdrop-blur-md bg-background/60 p-12 rounded-[2rem] border border-muted/20 shadow-2xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
            Olá, sou o Alfredo.
          </h1>
          <p className="text-lg md:text-xl text-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Construo experiências digitais interativas. Explore meus pensamentos, projetos e conquistas.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/blog"
              className="px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
            >
              Ver o Blog
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent text-foreground border border-muted/50 rounded-full font-semibold hover:border-primary/50 hover:bg-primary/5 transition-all hover:-translate-y-1 bg-background/50"
            >
              Entre em Contato
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
