import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown } from "lucide-react";

import { useHttpServices } from "@/hooks";

const sortOptions = [
  { label: "Most visited", value: "popular" },
  { label: "Newest", value: "recent" },
];

const fallbackImage =
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=80";

const footerLinks = ["Home"];

function formatDate(value) {
  if (!value) return "";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(new Date(value));
}

function pluralizeViews(count = 0) {
  const views = Number(count || 0);
  return `${views.toLocaleString()} ${views === 1 ? "view" : "views"}`;
}

function getPostCategory(post) {
  return post?.category?.name || "Uncategorized";
}

function getPostHref(post) {
  return `/article/${post._id}`;
}

function getPostsByCategory(posts, category) {
  return posts.filter((post) => {
    const postCategoryId = post?.category?._id || post?.category;
    return postCategoryId === category._id;
  });
}

function PostImage({ post, className = "", alt }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt || post.title || "Article cover"}
      className={className}
      src={post.coverPicture || fallbackImage}
    />
  );
}

export default function Home() {
  const { getData } = useHttpServices();
  const [sort, setSort] = useState("popular");

  const postsQuery = useQuery({
    queryKey: ["posts", sort],
    queryFn: () => getData({ path: `api/posts?limit=100&sort=${sort}` }),
  });

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: () => getData({ path: "api/categories" }),
  });

  const posts = useMemo(() => postsQuery.data?.posts || [], [postsQuery.data?.posts]);
  const categories = useMemo(
    () => categoriesQuery.data?.categories || [],
    [categoriesQuery.data?.categories]
  );
  const featuredPost = posts[0];
  const trendingPosts = posts.slice(0, 3);

  const categorySections = useMemo(() => {
    return categories
      .map((category) => ({
        ...category,
        posts: getPostsByCategory(posts, category),
      }))
      .filter((category) => category.posts.length > 0);
  }, [categories, posts]);

  const isLoading = postsQuery.isLoading || categoriesQuery.isLoading;
  const hasPosts = posts.length > 0;

  return (
    <>
      <Head>
        <title>Pen & Thoughts - Blog Homepage</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <header className="sticky top-0 z-50 bg-stone-50/95 backdrop-blur-sm">
          <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 md:px-12 lg:px-16">
            <Link className="font-serif text-2xl italic tracking-tight text-stone-900" href="/">
              Pen <span className="text-emerald-900">&amp;</span> Thoughts
            </Link>

            <nav className="hidden items-center gap-12 md:flex">
              <Link
                className="border-b border-stone-900 pb-1 font-mono text-xs font-medium uppercase tracking-widest text-stone-900"
                href="/"
              >
                Home
              </Link>
              <a
                className="font-mono text-xs font-medium uppercase tracking-widest text-stone-500 transition-colors hover:text-emerald-900"
                href="#categories"
              >
                Categories
              </a>
            </nav>

            <div className="flex items-center gap-6">
              <Link
                className="hidden border border-stone-900 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-stone-900 hover:border-b-2 md:inline-block"
                href="/articles/new"
              >
                Start Writing
              </Link>
            </div>
          </div>

          <svg
            aria-hidden="true"
            className="h-3 w-full text-emerald-900"
            preserveAspectRatio="none"
            viewBox="0 0 400 12"
          >
            <path
              d="M0,6 Q10,0 20,6 T40,6 T60,6 T80,6 T100,6 T120,6 T140,6 T160,6 T180,6 T200,6 T220,6 T240,6 T260,6 T280,6 T300,6 T320,6 T340,6 T360,6 T380,6 T400,6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </header>

        <main className="mx-auto w-full max-w-7xl space-y-16 px-6 py-16 md:px-12 lg:space-y-24 lg:px-16 lg:py-20">
          <div className="flex flex-col gap-4 border-b border-stone-300 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-900">
                Essays and field notes
              </p>
              <h1 className="mt-2 font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
                Recent thinking from the archive
              </h1>
            </div>

            <label className="flex w-full flex-col gap-2 sm:w-56">
              <span className="font-mono text-xs uppercase tracking-widest text-stone-500">
                Sort posts
              </span>
              <span className="relative">
                <select
                  className="w-full cursor-pointer appearance-none border border-stone-300 bg-stone-50 px-4 py-3 pr-10 font-mono text-xs uppercase tracking-widest text-stone-700 outline-none transition-colors focus:border-emerald-900"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
              </span>
            </label>
          </div>

          {isLoading && (
            <section className="border-b border-stone-300 pb-16">
              <p className="font-mono text-sm uppercase tracking-widest text-stone-500">
                Loading stories...
              </p>
            </section>
          )}

          {!isLoading && postsQuery.isError && (
            <section className="border-b border-stone-300 pb-16">
              <p className="font-mono text-sm uppercase tracking-widest text-stone-500">
                {postsQuery.error?.message || "Unable to load posts."}
              </p>
            </section>
          )}

          {!isLoading && !postsQuery.isError && !hasPosts && (
            <section className="border-b border-stone-300 pb-16">
              <p className="font-mono text-sm uppercase tracking-widest text-stone-500">
                No posts have been published yet.
              </p>
            </section>
          )}

          {!isLoading && !postsQuery.isError && featuredPost && (
            <>
              <section className="grid grid-cols-1 gap-10 border-b border-stone-300 pb-12 lg:grid-cols-12 lg:gap-16 lg:pb-16">
                <Link className="group lg:order-2 lg:col-span-7" href={getPostHref(featuredPost)}>
                  <PostImage
                    alt={featuredPost.title}
                    className="h-72 w-full object-top border border-stone-300 object-cover object-top transition-opacity group-hover:opacity-90 sm:h-[400px] lg:h-[500px]"
                    post={featuredPost}
                  />
                </Link>

                <div className="flex flex-col justify-center gap-6 lg:order-1 lg:col-span-5">
                  <span className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-900">
                    {getPostCategory(featuredPost)}
                  </span>
                  <Link href={getPostHref(featuredPost)}>
                    <h2 className="font-serif text-4xl font-bold leading-tight text-stone-900 transition-colors hover:text-emerald-900 sm:text-5xl">
                      {featuredPost.title}
                    </h2>
                  </Link>
                  <p className="text-base leading-relaxed text-stone-600">
                    {featuredPost.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-stone-500">
                    <span>{formatDate(featuredPost.createdAt)}</span>
                    <span className="text-stone-300">/</span>
                    <span>{featuredPost.totalReadMins || 1} min read</span>
                    <span className="text-stone-300">/</span>
                    <span>{pluralizeViews(featuredPost.viewCount)}</span>
                  </div>
                </div>
              </section>

              <section className="flex flex-col divide-y divide-stone-300 border-b border-stone-300 sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {trendingPosts.map((post, index) => (
                  <Link
                    className="group flex items-start gap-4 py-6 first:pt-0 last:pb-0 sm:px-8 sm:py-10 sm:first:pl-0 sm:last:pr-0"
                    href={getPostHref(post)}
                    key={post._id}
                  >
                    <span className="font-mono text-3xl font-bold text-emerald-900/30 transition-colors group-hover:text-emerald-900">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-xs uppercase tracking-widest text-stone-500">
                        {getPostCategory(post)}
                      </span>
                      <h3 className="font-serif text-lg font-semibold leading-snug text-stone-900 transition-colors group-hover:text-emerald-900">
                        {post.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </section>
            </>
          )}

          {!isLoading && !postsQuery.isError && categorySections.length > 0 && (
            <section id="categories" className="space-y-16 scroll-mt-28">
              {categorySections.map((category) => (
                <div key={category._id}>
                  <div className="mb-10 flex items-end justify-between border-b border-stone-900 pb-4">
                    <h2 className="font-serif text-3xl font-bold text-stone-900">
                      Latest in {category.name}
                    </h2>
                    <span className="font-mono text-xs uppercase tracking-widest text-stone-500">
                      {category.posts.length} {category.posts.length === 1 ? "essay" : "essays"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                    {category.posts.map((post) => (
                      <article className="group flex flex-col" key={post._id}>
                        <Link className="mb-5 overflow-hidden border border-stone-300" href={getPostHref(post)}>
                          <PostImage
                            alt={post.title}
                            className="h-56 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            post={post}
                          />
                        </Link>

                        <span className="mb-2 font-mono text-xs uppercase tracking-widest text-emerald-900">
                          {getPostCategory(post)}
                        </span>
                        <Link href={getPostHref(post)}>
                          <h3 className="mb-3 font-serif text-xl font-semibold leading-snug text-stone-900 transition-colors hover:text-emerald-900">
                            {post.title}
                          </h3>
                        </Link>
                        <p className="mb-5 flex-1 text-sm leading-relaxed text-stone-600">
                          {post.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 border-t border-stone-300 pt-4 font-mono text-xs uppercase tracking-widest text-stone-500">
                          <span>{formatDate(post.createdAt)}</span>
                          <span className="text-stone-300">/</span>
                          <span>{post.totalReadMins || 1} min read</span>
                          <span className="text-stone-300">/</span>
                          <span>{pluralizeViews(post.viewCount)}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}
        </main>

        <footer className="border-t border-stone-300">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-16 md:flex-row md:items-start md:justify-between md:px-12 lg:px-16">
            <div className="flex max-w-sm flex-col gap-3">
              <span className="font-serif text-2xl italic text-stone-900">
                Pen <span className="text-emerald-900">&amp;</span> Thoughts
              </span>
              <p className="text-sm text-stone-600">
                Editorial notes on technology, culture, and the quiet in between.
              </p>
              <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
                {"\u00A9 2027 Pen & Thoughts"}
              </p>
            </div>

            <nav className="flex gap-10">
              {footerLinks.map((link) => (
                <Link
                  className="font-mono text-xs uppercase tracking-widest text-stone-500 transition-colors hover:text-emerald-900"
                  href="/"
                  key={link}
                >
                  {link}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </>
  );
}
