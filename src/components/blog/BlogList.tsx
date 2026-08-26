"use client";

import { motion } from "framer-motion";
import { BLOG_POSTS } from "@/lib/blog";

export default function BlogList() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 md:px-10 border-b border-[var(--border)] overflow-hidden">
        <div className="absolute inset-0 grid-pattern pointer-events-none opacity-50" />
        <div className="container relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-display-xl mb-6"
          >
            Insights &amp; <span className="text-accent">field notes.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg max-w-[48ch]"
          >
            Essays on full-stack web engineering, design systems, performance optimization, and building SaaS products that last.
          </motion.p>
        </div>
      </section>

      {/* Posts List */}
      <section className="section-pad px-4 sm:px-6 md:px-10">
        <div className="container">
          <div className="flex flex-col gap-6">
            {BLOG_POSTS.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <a
                  href={`/blog/${post.slug}`}
                  className="group block p-8 sm:p-10 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-accent)] transition-all"
                >
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <span className="text-label text-[9px] px-2.5 py-1 rounded-full border border-[var(--border-accent)] text-[var(--accent)]">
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

                  <h2 className="font-[family-name:var(--font-display)] font-700 text-[clamp(22px,3vw,32px)] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-[1.15] mb-4">
                    {post.title}
                  </h2>

                  <p className="text-body text-[15px] max-w-3xl mb-6">
                    {post.excerpt}
                  </p>

                  <span className="inline-flex items-center gap-2 text-label text-[11px] text-[var(--accent)] group-hover:translate-x-1 transition-transform">
                    Read Essay
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M1 6H11M11 6L6 1M11 6L6 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
