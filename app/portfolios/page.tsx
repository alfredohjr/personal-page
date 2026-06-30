import PomodoroApp from "@/components/PomodoroApp";
import ChristmasLights from "@/components/ChristmasLights";
import PorscheViewer3D from "@/components/PorscheViewer3D";

export default function PortfoliosPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 w-full">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Portfólio e Projetos</h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Uma coleção de aplicações web funcionais, componentes de UI e experimentos digitais.
        </p>
      </div>

      <div className="space-y-24">
        {/* Projeto 1: Pomodoro */}
        <section className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Componente Interativo em Destaque
            </div>
            <h2 className="text-3xl font-bold">Focus Flow: Pomodoro em Next.js</h2>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Um timer Pomodoro premium construído do zero. Com anel de progresso SVG animado,
              gerenciamento de estado para os intervalos de Foco e Pausa, e um layout glassmorphism
              dinâmico que altera as cores conforme o modo atual.
            </p>
            <ul className="space-y-2 text-muted">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mr-3" /> React Hooks (useState, useEffect)
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mr-3" /> Animação SVG e Matemática
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mr-3" /> Design UI/UX com Tailwind CSS
              </li>
            </ul>
          </div>

          <div className="lg:w-1/2 w-full p-4 lg:p-8 bg-muted/5 rounded-[3rem] border border-muted/10 relative">
            <div className="absolute top-4 left-4 flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="pt-8">
              <PomodoroApp />
            </div>
          </div>
        </section>

        {/* Projeto 2: Luzes de Natal */}
        <section className="flex flex-col lg:flex-row-reverse items-center gap-12">
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
              Arte CSS e Desafio de Estado
            </div>
            <h2 className="text-3xl font-bold">Luzes Festivas Interativas</h2>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Uma exploração lúdica de Box Shadows CSS e ciclos de vida do estado React para simular
              lâmpadas físicas. Efeitos de brilho realistas com sombras relativas e layouts escalonados
              em um fio absoluto.
            </p>
            <ul className="space-y-2 text-muted">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3" /> CSS Gloss e Sombreamento Complexo
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3" /> Loops de Eventos com useEffect
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3" /> Estilização orientada a componentes
              </li>
            </ul>
          </div>

          <div className="lg:w-1/2 w-full p-4 lg:p-8 bg-muted/5 rounded-[3rem] border border-muted/10 relative flex justify-center items-center">
            <div className="w-full">
              <ChristmasLights />
            </div>
          </div>
        </section>

        {/* Projeto 3: Viewer 3D */}
        <section className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium">
              Renderização 3D e WebGL
            </div>
            <h2 className="text-3xl font-bold">Showcase: Capacete Cyberpunk</h2>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Um visualizador 3D interativo renderizando um capacete futurista danificado.
              Construído com controles de apresentação do React Three Fiber e iluminação ambiente
              para reflexos fotorrealistas.
            </p>
            <ul className="space-y-2 text-muted">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-3" /> Carregamento de modelos GLTF/GLB
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-3" /> Iluminação HDRI cinemática
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-3" /> Câmera interativa de apresentação
              </li>
            </ul>
          </div>

          <div className="lg:w-1/2 w-full flex justify-center items-center">
            <PorscheViewer3D />
          </div>
        </section>
      </div>
    </div>
  );
}
