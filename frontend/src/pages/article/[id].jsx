import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowLeft, Bookmark, Clock3, Eye, Share2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { useHttpServices } from "@/hooks";

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(value));
}

function ArticleContent({ html }) {
  return (
    <div
      className="article-content font-mono text-sm leading-8 text-stone-700 [&_a]:text-emerald-900 [&_a]:underline [&_blockquote]:my-8 [&_blockquote]:border-l-2 [&_blockquote]:border-emerald-900 [&_blockquote]:pl-5 [&_blockquote]:italic [&_h1]:mb-4 [&_h1]:mt-10 [&_h1]:font-serif [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-stone-900 [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-stone-900 [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-stone-900 [&_img]:my-8 [&_img]:h-auto [&_img]:w-full [&_img]:border [&_img]:border-stone-200 [&_li]:ml-6 [&_li]:list-disc [&_ol]:my-5 [&_p]:my-5 [&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:bg-stone-900 [&_pre]:p-5 [&_pre]:text-stone-100 [&_strong]:font-bold [&_ul]:my-5"
      dangerouslySetInnerHTML={{ __html: html || "" }}
    />
  );
}

export default function ArticleDetails() {
  const router = useRouter();
  const { getData } = useHttpServices();
  const postId = router.query.id;

  const postQuery = useQuery({
    queryKey: ["post", postId],
    queryFn: () => getData({ path: `api/posts/${postId}` }),
    enabled: router.isReady && Boolean(postId),
  });

  if (postQuery.isLoading || !router.isReady) return <PageMessage message="Loading article..." />;
  if (postQuery.isError || !postQuery.data?.post) {
    return <PageMessage message={postQuery.error?.message || "Article not found."} />;
  }

  const post = postQuery.data.post;
  const title = post.title || "Untitled article";

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 antialiased">
      <Head>
        <title>{title} | Pen & Thoughts</title>
        <meta name="description" content={post.description || title} />
      </Head>

      <header className="sticky top-0 z-20 border-b border-stone-200 bg-stone-50/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 md:px-12 lg:px-16">
          <Link className="font-serif text-2xl italic tracking-tight" href="/">
            Pen <span className="text-emerald-900">&amp;</span> Thoughts
          </Link>
          <nav className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-stone-500">
            <Link className="transition-colors hover:text-emerald-900" href="/">Home</Link>
            <Link className="hidden transition-colors hover:text-emerald-900 sm:block" href="/articles/new">Write</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-6 py-16 md:px-0 md:py-24">
        <article>
          <header className="mb-12 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-900">{post.category?.name || "Uncategorized"}</span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-stone-900 sm:text-6xl">{title}</h1>
            {post.description && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">{post.description}</p>}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-stone-500">
              <span>{post.authorName}</span><span aria-hidden="true">/</span><span>{formatDate(post.createdAt)}</span><span aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{post.totalReadMins || 1} min read</span><span aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{post.viewCount || 0}</span>
            </div>
          </header>

          {post.coverPicture && <img className="mb-14 max-h-[30rem] w-full object-cover" src={post.coverPicture} alt={title} />}
          <ArticleContent html={post.fullContent} />

          <footer className="mt-14 flex flex-col gap-6 border-t border-stone-300 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {(post.tags || []).map((tag) => <span className="border border-stone-300 px-3 py-1 font-mono text-xs text-stone-600" key={tag}>{tag}</span>)}
            </div>
            <div className="flex gap-2">
              <button aria-label="Share article" className="border border-stone-300 p-2 text-stone-600 hover:border-emerald-900 hover:text-emerald-900" type="button"><Share2 className="h-4 w-4" /></button>
              <button aria-label="Bookmark article" className="border border-stone-300 p-2 text-stone-600 hover:border-emerald-900 hover:text-emerald-900" type="button"><Bookmark className="h-4 w-4" /></button>
            </div>
          </footer>
        </article>
        <Link className="mt-16 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-900" href="/"><ArrowLeft className="h-4 w-4" /> Back home</Link>
      </main>
    </div>
  );
}

function PageMessage({ message }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-50 px-6 text-center">
      <div><p className="font-mono text-sm text-stone-600">{message}</p><Link className="mt-5 inline-block font-mono text-xs uppercase tracking-widest text-emerald-900" href="/">Back home</Link></div>
    </main>
  );
}
