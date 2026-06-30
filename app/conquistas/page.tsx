import React from 'react';
import { Metadata } from 'next';
import conquistas from '@/data/conquistas';

export const metadata: Metadata = {
  title: 'Conquistas | Alfredo',
  description: 'Uma lista de desafios, livros lidos e outras conquistas pessoais.',
};

export default function ConquistasPage() {

  return (
    <div className="flex-1 w-full bg-background py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Elementos de background decorativos */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-20 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 text-foreground">
            Mural de <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Conquistas</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto font-light leading-relaxed">
            Uma galeria dedicada ao crescimento contínuo. Aqui compartilho meus desafios superados, livros desbravados e cursos finalizados.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-10">
          {conquistas.map((item) => (
            <div 
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-white/5 dark:bg-black/20 backdrop-blur-xl border border-muted/20 shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-primary/20 hover:border-primary/40"
            >
              <div className="h-56 w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-60" />
                <img 
                  src={item.imagem} 
                  alt={item.titulo}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute top-5 right-5 z-20 bg-black/50 backdrop-blur-md px-4 py-1.5 text-xs uppercase tracking-wider rounded-full font-bold border border-white/10 text-white shadow-lg flex items-center gap-2">
                   <span className="text-base">{item.icone}</span> {item.categoria}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow z-20 relative bg-gradient-to-b from-transparent to-black/10">
                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {item.titulo}
                </h3>
                <p className="text-muted mb-8 flex-grow leading-relaxed">
                  {item.descricao}
                </p>
                <div className="flex items-center justify-between mt-auto pt-5 border-t border-muted/20">
                  <span className="text-sm text-muted font-medium flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    {item.data}
                  </span>
                  <span className={`text-xs uppercase tracking-wider font-bold px-3 py-1.5 rounded-full inline-block ${
                    item.status === 'Concluído' 
                      ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                      : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
