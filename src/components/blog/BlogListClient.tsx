"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogPost,
  type BlogCategoryLabel,
} from "@/data/blog";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

type CategoryTab = "Tümü" | BlogCategoryLabel;

export function BlogListClient({ posts = BLOG_POSTS }: { posts?: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryTab>("Tümü");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");
  const filteredPosts = posts.filter((post) => {
    const matchesCat =
      selectedCategory === "Tümü" || post.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      post.title.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
      post.excerpt.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
      post.tags.some((t) =>
        t.toLocaleLowerCase("tr-TR").includes(normalizedQuery)
      );
    return matchesCat && matchesSearch;
  });

  const featuredPost =
    selectedCategory === "Tümü" && !normalizedQuery ? filteredPosts[0] : null;
  const gridPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-white p-4 shadow-2xs lg:flex-row lg:items-center">
        <div role="tablist" aria-label="Blog kategorileri" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "Tümü"}
            onClick={() => setSelectedCategory("Tümü")}
            className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
              selectedCategory === "Tümü"
                ? "bg-brand-green text-white"
                : "border border-border-subtle bg-surface-neutral text-text-secondary hover:text-text-primary"
            }`}
          >
            Tümü ({posts.length})
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                selectedCategory === cat
                  ? "bg-brand-green text-white"
                  : "border border-border-subtle bg-surface-neutral text-text-secondary hover:text-text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Haber veya konu ara..."
            aria-label="Haber veya konu ara"
            className="min-h-[42px] w-full rounded-lg border border-border-subtle bg-surface-neutral pr-3 pl-10 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-green focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Featured Horizontal Card */}
      {featuredPost ? (
        <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-border-warm bg-white shadow-xs transition-shadow hover:shadow-md lg:grid-cols-12">
          <Link
            href={`/blog/${featuredPost.slug}`}
            aria-label={`${featuredPost.title} yazısını oku`}
            className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-green lg:col-span-6"
          >
            <ResponsiveMedia
              src={featuredPost.coverImageUrl}
              alt={featuredPost.coverImageAlt}
              aspectClass="aspect-[16/9] lg:h-full"
              sizes="(max-width: 1024px) 100vw, 50vw"
              eager
              unoptimized={Boolean(featuredPost.videoUrl)}
              className="group-hover:[&_img]:scale-[1.03]"
            />
          </Link>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
              <span className="rounded-full bg-brand-green-soft px-3 py-1 font-semibold text-brand-green-text">
                {featuredPost.category}
              </span>
            </div>

            <h2 className="font-display mt-4 text-2xl font-bold leading-snug text-text-primary sm:text-[28px]">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="hover:text-brand-green-text"
              >
                {featuredPost.title}
              </Link>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              {featuredPost.excerpt}
            </p>
            <div className="mt-6">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
              >
                <span>Yazıyı Oku</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      ) : null}

      {/* Remaining Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-white p-10 text-center">
          <p className="text-base font-semibold text-text-primary">
            Aramanızla eşleşen yazı bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("Tümü");
              setQuery("");
            }}
            className="mt-4 inline-flex min-h-[42px] items-center rounded-lg bg-brand-green px-4 text-sm font-semibold text-white cursor-pointer"
          >
            Tüm Yazıları Göster
          </button>
        </div>
      ) : gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {gridPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href={`/blog/${post.slug}`}
                aria-label={`${post.title} yazısını oku`}
                className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-green"
              >
                <ResponsiveMedia
                  src={post.coverImageUrl}
                  unoptimized={Boolean(post.videoUrl)}
                  alt={post.coverImageAlt}
                  aspectClass="aspect-[16/9]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="group-hover:[&_img]:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                  <span className="rounded-full bg-brand-green-soft px-2.5 py-0.5 font-semibold text-brand-green-text">
                    {post.category}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-text-primary">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-brand-green-text"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green-text"
                >
                  <span>Devamını Oku</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
