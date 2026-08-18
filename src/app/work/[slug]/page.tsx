import { notFound } from "next/navigation";
import { works, getWorkBySlug } from "@/lib/works";
import CaseStudyContent from "./CaseStudyContent";

// Generate static params for all works
export async function generateStaticParams() {
  return works.map((work) => ({
    slug: work.slug,
  }));
}

// Generate metadata for each case study
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getWorkBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
    keywords: [...project.services, project.client, "Elitempire Case Study"],
    openGraph: {
      title: `${project.title} | Elitempire Case Study`,
      description: project.tagline,
      url: `https://elitempire.in/work/${project.slug}`,
      type: "article",
      images: [
        {
          url: "/logo-transparent.png",
          width: 1200,
          height: 630,
          alt: `${project.title} Case Study Preview`,
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Elitempire Case Study`,
      description: project.tagline,
      images: ["/logo-transparent.png"],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getWorkBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getWorkBySlug(project.nextProject);

  return <CaseStudyContent project={project} nextProject={nextProject} />;
}
