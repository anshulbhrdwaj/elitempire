"use client";

// Single marquee — ONE per page rule (skill §5, MARQUEE MAX-ONE-PER-PAGE)
// Shows tech stack and partner logos via Simple Icons CDN
// NO category labels under logos (logo-only rule)

const LOGOS = [
  { name: "React",       slug: "react"       },
  { name: "Next.js",     slug: "nextdotjs"   },
  { name: "TypeScript",  slug: "typescript"  },
  { name: "Node.js",     slug: "nodedotjs"   },
  { name: "PostgreSQL",  slug: "postgresql"  },
  { name: "Supabase",    slug: "supabase"    },
  { name: "Stripe",      slug: "stripe"      },
  { name: "Vercel",      slug: "vercel"      },
  { name: "Tailwind",    slug: "tailwindcss" },
  { name: "AWS",         slug: "amazonaws"   },
  { name: "Figma",       slug: "figma"       },
  { name: "GitHub",      slug: "github"      },
];

function LogoItem({ name, slug }: { name: string; slug: string }) {
  return (
    <span className="flex items-center gap-3 shrink-0 px-8">
      {/* Simple Icons CDN — white color */}
      <img
        src={`https://cdn.simpleicons.org/${slug}/808080`}
        alt={name}
        width={20}
        height={20}
        loading="lazy"
        decoding="async"
        className="w-5 h-5 opacity-40 grayscale hover:opacity-70 hover:grayscale-0 transition-all duration-300"
      />
      <span className="text-label text-[var(--text-dim)] text-[10px]">{name}</span>
    </span>
  );
}

export default function TrustBar() {
  // Duplicate array for seamless loop
  const items = [...LOGOS, ...LOGOS];

  return (
    <div className="relative w-full overflow-hidden py-6 border-t border-b border-[var(--border)]">
      {/* Fade masks on edges */}
      <div
        className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, var(--bg), transparent)" }}
      />
      <div
        className="absolute right-0 top-0 h-full w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, var(--bg), transparent)" }}
      />

      <div className="flex animate-marquee-left" style={{ width: "max-content" }}>
        {items.map((logo, i) => (
          <LogoItem key={`${logo.slug}-${i}`} name={logo.name} slug={logo.slug} />
        ))}
      </div>
    </div>
  );
}
