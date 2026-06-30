import { notFound } from "next/navigation";
import Link from "next/link";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { getAllPosts, getPost } from "@/lib/posts";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 w-full">
      <Link href="/blog" className="text-muted hover:text-primary mb-8 inline-flex items-center transition-colors">
        <span className="mr-2">←</span> Voltar ao Blog
      </Link>

      <header className="mb-10">
        <p className="text-sm text-muted font-mono mb-3">{post.date}</p>
        <h1 className="text-4xl font-bold tracking-tight mb-4">{post.title}</h1>
        {post.tags.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <article className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-h1:text-4xl prose-a:text-primary hover:prose-a:text-primary/80">
        <MarkdownRenderer content={post.content} />
      </article>

      <hr className="my-12 border-muted/20" />
      <div className="bg-muted/5 rounded-2xl p-8 border border-muted/10 text-center">
        <h3 className="text-xl font-bold mb-3">Gostou do conteúdo?</h3>
        <p className="text-muted mb-6">Tem uma ideia, projeto ou só quer trocar uma ideia? Me manda uma mensagem.</p>
        <Link
          href="/contact"
          className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:-translate-y-0.5"
        >
          Entre em Contato →
        </Link>
      </div>
    </div>
  );
}
