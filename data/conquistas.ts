export type Conquista = {
  id: number;
  titulo: string;
  descricao: string;
  categoria: "Livro" | "Curso" | "Desafio" | "Projeto" | "Certificação";
  data: string;
  imagem: string;
  status: "Concluído" | "Em andamento";
  icone: string;
};

const conquistas: Conquista[] = [
  {
    id: 1,
    titulo: "Código Limpo (Clean Code)",
    descricao: "Leitura profunda do clássico sobre hábitos e práticas que geram um código robusto, manutenível e elegante.",
    categoria: "Livro",
    data: "2025-10-15",
    imagem: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop",
    status: "Concluído",
    icone: "📚",
  },
  {
    id: 2,
    titulo: "Arquitetura Limpa",
    descricao: "Entendimento profundo na arte da estruturação de sistemas visando escalabilidade e alta flexibilidade para mudanças futuras.",
    categoria: "Livro",
    data: "2026-01-20",
    imagem: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=600&auto=format&fit=crop",
    status: "Concluído",
    icone: "🏛️",
  },
  {
    id: 3,
    titulo: "Next.js Avançado",
    descricao: "Dominar o ecossistema com App Router, server actions, e otimizações pesadas de performance no front-end.",
    categoria: "Curso",
    data: "Em andamento",
    imagem: "https://images.unsplash.com/photo-1627398225058-631f4ce62091?q=80&w=600&auto=format&fit=crop",
    status: "Em andamento",
    icone: "⚛️",
  },
  {
    id: 4,
    titulo: "Desafio 100 Dias de Código",
    descricao: "Um desafio pessoal de codar no mínimo uma hora por dia, todos os dias durante 100 dias, sem interrupções.",
    categoria: "Desafio",
    data: "2026-03-01",
    imagem: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
    status: "Concluído",
    icone: "💻",
  },
];

export default conquistas;
