"use client";

import { motion } from "framer-motion";
import type { BlogPost } from "@/lib/blog";

export default function BlogPostContent({ post }: { post: BlogPost }) {
  return (
    <article className="min-h-screen pt-36 pb-24 px-4 sm:px-6 md:px-10">
      <div className="container max-w-3xl">
        {/* Back Link */}
        <a
          href="/blog"
          className="inline-flex items-center gap-2 text-label text-[10px] text-[var(--accent)] hover:underline mb-10"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M11 6H1M1 6L6 1M1 6L6 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to all articles
        </a>

        {/* Post Header */}
        <header className="mb-14 pb-8 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="text-label text-[9px] px-3 py-1 rounded-full border border-[var(--border-accent)] text-[var(--accent)]">
              {post.category}
            </span>
            <span className="text-label text-[10px] text-[var(--text-dim)]">
              {post.date}
            </span>
            <span className="text-[var(--text-dim)]">•</span>
            <span className="text-label text-[10px] text-[var(--text-dim)]">
              {post.readTime}
            </span>
          </div>

          <h1 className="text-display-md mb-6 leading-[1.1]">
            {post.title}
          </h1>

          <p className="text-body-lg text-[var(--text-secondary)]">
            {post.excerpt}
          </p>
        </header>

        {/* Post Content */}
        <div className="flex flex-col gap-6 text-body-lg text-[var(--text-secondary)] leading-relaxed">
          {post.content.map((paragraph, i) => (
            <p key={i}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Author / CTA Footer */}
        <footer className="mt-16 pt-10 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="text-label text-[var(--text-dim)] text-[9px] block mb-1">PUBLISHED BY</span>
            <span className="font-[family-name:var(--font-body)] font-600 text-[var(--text-primary)] text-[14px]">
              Elitempire Engineering Studio
            </span>
          </div>

          <a href="/contact" className="btn-filled">
            Start a Project
          </a>
        </footer>
      </div>
    </article>
  );
}
