"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function AnimatedImage({ src, alt, className, priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className={`object-cover transition-all duration-700 ${loaded ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
        onLoad={() => setLoaded(true)}
        sizes="100vw"
      />
    </div>
  );
}

type Project = {
  slug: string;
  name: string;
  type: string;
  year: string;
  location: string;
  area: string;
  status: string;
  challenge: string;
  approach: string;
  result: string;
  images: string[];
  testimonial?: {
    text: string;
    author: string;
    role: string;
  };
};

type Props = {
  project: Project;
  prevProject?: { slug: string; name: string } | null;
  nextProject?: { slug: string; name: string } | null;
};

export function ProjectContent({ project, prevProject, nextProject }: Props) {
  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <section className="relative h-[80vh] min-h-[600px]">
        <AnimatedImage src={project.images[0]} alt={project.name} className="h-full" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 pb-16 px-6 md:px-10">
          <div className="max-w-4xl">
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-2">{project.type} · {project.year}</p>
            <h1 className="font-heading text-5xl md:text-7xl text-white leading-[0.9] tracking-wide">
              {project.name}
            </h1>
            <p className="mt-2 text-white/60">{project.location} · {project.area} m2 · {project.status}</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            <div>
              <h2 className="font-heading text-2xl">El reto</h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">{project.challenge}</p>
            </div>
            <div>
              <h2 className="font-heading text-2xl">Enfoque</h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">{project.approach}</p>
            </div>
          </div>
          <div className="mt-12">
            <h2 className="font-heading text-2xl">Resultado</h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">{project.result}</p>
          </div>
        </div>
      </section>

      {project.images.length > 1 && (
        <section className="py-8 px-6 md:px-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.images.slice(1).map((img, i) => (
              <div key={i} className="relative aspect-[4/3]">
                <AnimatedImage src={img} alt={`${project.name} ${i + 2}`} className="h-full" />
              </div>
            ))}
          </div>
        </section>
      )}

      {project.testimonial && (
        <section className="py-16 md:py-24 px-6 md:px-10 bg-[var(--ink)]">
          <div className="max-w-3xl mx-auto">
            <div className="text-[80px] leading-none text-white/20 font-heading">"</div>
            <blockquote className="font-heading text-2xl md:text-3xl text-white italic leading-relaxed -mt-4">
              {project.testimonial.text}
            </blockquote>
            <div className="mt-8">
              <p className="text-white">{project.testimonial.author}</p>
              <p className="text-white/60 text-sm">{project.testimonial.role}</p>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)] mb-6">¿Proyecto similar?</p>
          <h2 className="font-heading text-3xl md:text-4xl">Hablemos de tu idea</h2>
          <Link href="/contacto" className="inline-block mt-8 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)] hover:text-[var(--accent)] border-b border-[var(--line)] hover:border-[var(--accent)] pb-1 transition-all">
            Comentar proyecto
          </Link>
        </div>
      </section>

      <nav className="flex justify-between border-t border-[var(--line)] px-6 md:px-10 py-8">
        {prevProject ? (
          <Link href={`/proyectos/${prevProject.slug}`} className="group">
            <span className="text-[20px] text-[var(--ink-soft)] group-hover:text-[var(--accent)]">←</span>
          </Link>
        ) : <div />}
        {nextProject ? (
          <Link href={`/proyectos/${nextProject.slug}`} className="group">
            <span className="text-[20px] text-[var(--ink-soft)] group-hover:text-[var(--accent)]">→</span>
          </Link>
        ) : <div />}
      </nav>
    </div>
  );
}