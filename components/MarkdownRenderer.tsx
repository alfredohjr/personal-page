import ReactMarkdown from "react-markdown";

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown
      components={{
        h1: ({ node, ...props }) => <h1 className="text-4xl font-bold tracking-tight mb-6 text-foreground" {...props} />,
        h2: ({ node, ...props }) => <h2 className="text-2xl font-bold mt-10 mb-4 border-b border-muted/20 pb-2 text-foreground" {...props} />,
        h3: ({ node, ...props }) => <h3 className="text-xl font-semibold mt-8 mb-4 text-foreground/90" {...props} />,
        p: ({ node, ...props }) => <p className="leading-7 mb-6 text-foreground/80" {...props} />,
        ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-6 space-y-2 text-foreground/80" {...props} />,
        ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-6 space-y-2 text-foreground/80" {...props} />,
        blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-primary/50 pl-4 italic text-muted my-6" {...props} />,
        code: ({ node, inline, className, children, ...props }: any) => {
          const match = /language-(\w+)/.exec(className || "");
          return !inline && match ? (
            <div className="relative rounded-lg overflow-hidden my-6 bg-[#1a1b26] border border-muted/20">
              <div className="flex items-center px-4 py-2 bg-[#1f2130] text-xs text-muted font-mono border-b border-muted/20">
                {match[1]}
              </div>
              <pre className="p-4 overflow-x-auto text-sm text-gray-300">
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            </div>
          ) : (
            <code className="bg-muted/20 text-accent font-mono text-sm px-1.5 py-0.5 rounded" {...props}>
              {children}
            </code>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
