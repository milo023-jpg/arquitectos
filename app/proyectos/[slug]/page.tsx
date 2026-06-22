import { notFound } from "next/navigation";
import { projects } from "../../site-data";
import { ProjectContent } from "../ProjectContent";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} | Atelier Norte`,
    description: `${project.type} en ${project.location} — ${project.area}m2`,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <ProjectContent 
      project={project}
      prevProject={prevProject ? { slug: prevProject.slug, name: prevProject.name } : null}
      nextProject={nextProject ? { slug: nextProject.slug, name: nextProject.name } : null}
    />
  );
}