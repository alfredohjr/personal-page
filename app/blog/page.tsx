import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function BlogList() {
  const posts = getAllPosts();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 w-full">
      <h1 className="text-4xl font-bold mb-4 tracking-tight">Blog</h1>
      <p className="text-muted mb-12 text-lg">Pensamentos sobre engenharia de software, web 3D e produtividade.</p>

      <div className="space-y-8">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group block p-6 rounded-2xl border border-muted/20 bg-background/50 hover:bg-muted/10 transition-all hover:-translate-y-1 shadow-sm hover:shadow-md"
          >
            <Link href={`/blog/${post.slug}`}>
              <div className="flex justify-between items-baseline mb-2">
                <h2 className="text-2xl font-semibold group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <span className="text-sm text-muted font-mono">{post.date}</span>
              </div>
              <p className="text-foreground/70 mb-4">{post.excerpt}</p>
              {post.tags.length > 0 && (
                <div className="flex gap-2 mb-4 flex-wrap">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex items-center text-sm font-medium text-primary">
                Ler artigo <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          </article>
        ))}

        {posts.length === 0 && (
          <p className="text-muted text-center py-16">Nenhum post publicado ainda.</p>
        )}
      </div>
    </div>
  );
}
