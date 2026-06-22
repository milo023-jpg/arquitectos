"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const images = {
  hero: "/images/hero.jpg",
  example1: "/images/example/Imagen pegada (6).png",
  example2: "/images/example/Imagen pegada (7).png",
  example3: "/images/example/Imagen pegada (8).png",
  example4: "/images/example/Imagen pegada (9).png",
  example5: "/images/example/Imagen pegada (10).png",
  example6: "/images/example/Imagen pegada (11).png",
  project1: "/images/projects/casa-roble-1.jpg",
  project2: "/images/projects/loft-beatriz-1.jpg",
  project3: "/images/projects/mercamino-1.jpg",
};

function AnimatedImage({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className={`object-cover transition-all duration-700 ${
          loaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
        }`}
        onLoad={() => setLoaded(true)}
        sizes="100vw"
      />
    </div>
  );
}

function HeroEditorial() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatedImage
        src={images.hero}
        alt="Arquitectura residencial"
        className="h-full"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/50" />

      <div
        className={`absolute bottom-10 left-6 md:left-10 transition-all duration-1000 delay-300 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-white/50 text-[11px] uppercase tracking-[0.25em] mb-3">
          Ciudad de México
        </p>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-white leading-[0.88] tracking-wide max-w-3xl">
          Espacios que<br />
          <span className="italic font-light">hablan</span>
        </h1>
      </div>

      <div
        className={`absolute bottom-6 left-6 md:left-10 transition-all duration-1000 delay-500 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-4 text-white/40 text-[10px] uppercase tracking-[0.2em]">
          <span className="w-8 h-[1px] bg-white/40" />
          Desliza
        </div>
      </div>
    </section>
  );
}

function EditorialBlock() {
  return (
    <section className="relative min-h-[110vh] py-20 md:py-32 px-5 md:px-10 bg-[var(--paper)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
          <div className="md:col-span-7">
            <AnimatedImage
              src={images.example2}
              alt="Proyecto editorial"
              className="aspect-[4/5] md:aspect-[3/4]"
            />
          </div>

          <div className="md:col-span-5 flex flex-col justify-end md:pt-28">
            <p className="text-[var(--accent)] text-[10px] uppercase tracking-[0.3em] mb-4">
              Residencial
            </p>
            <h2 className="font-heading text-4xl md:text-5xl leading-[0.9] tracking-wide text-[var(--ink)]">
              Entre piedra<br />
              <span className="italic">y luz</span>
            </h2>
            <p className="mt-6 text-[var(--ink-soft)] text-sm leading-relaxed max-w-xs">
              Rehabilitación de masía del XIX. Los muros originales cuentan la historia.
            </p>
            <Link
              href="/proyectos/casa-roble"
              className="mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors group"
            >
              Ver proyecto
              <span className="w-4 h-[1px] bg-current transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AsymmetricGallery() {
  const galleryItems = [
    { src: images.example3, alt: "Interior", col: "md:col-span-5", aspect: "aspect-[3/4]" },
    { src: images.example4, alt: "Exterior", col: "md:col-span-4", aspect: "aspect-square" },
    { src: images.example5, alt: "Detalle", col: "md:col-span-3", aspect: "aspect-[2/3]" },
  ];

  return (
    <section className="py-16 md:py-24 px-5 md:px-10 bg-[var(--paper-soft)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 md:mb-16">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)]">
            Selección
          </p>
          <p className="font-heading text-2xl md:text-3xl italic text-[var(--ink)]">
            2023—2024
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
          {galleryItems.map((item, i) => (
            <div key={i} className={`${item.col}`}>
              <Link href="/proyectos" className="block group">
                <div className={`relative overflow-hidden ${item.aspect}`}>
                  <AnimatedImage
                    src={item.src}
                    alt={item.alt}
                    className="h-full"
                  />
                  <div className="absolute inset-0 bg-[var(--ink)]/0 group-hover:bg-[var(--ink)]/10 transition-colors duration-500" />
                </div>
                <p className="mt-3 text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] group-hover:text-[var(--accent)] transition-colors">
                  {item.alt}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImageQuote() {
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-10 overflow-hidden bg-[var(--paper)]">
      <div className="max-w-6xl mx-auto">
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute -top-6 -left-2 text-[100px] leading-none text-[var(--sand)]/40 font-heading">
              "
            </div>
            <blockquote className="relative font-heading text-3xl md:text-4xl leading-[1.1] text-[var(--ink)] italic pl-3">
              Diseñamos espacios que<br />
              envejecen bien.
            </blockquote>
            <p className="mt-6 pl-3 text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)]">
              Enfoque temporal
            </p>
          </div>

          <div className="order-1 md:order-2 -mt-8 md:mt-0">
            <AnimatedImage
              src={images.example6}
              alt="Detalle arquitectónico"
              className="aspect-[3/4]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function HorizontalScroll() {
  const projects = [
    { src: images.project1, name: "Casa del Roble", location: "Cercedilla", slug: "casa-roble" },
    { src: images.project2, name: "Loft Beatriz", location: "Chamberí", slug: "loft-beatriz" },
    { src: images.project3, name: "Local Mercamino", location: "Chamberí", slug: "local-mercamino" },
    { src: images.project1, name: "Casa García", location: "Pozuelo", slug: "casa-garcia" },
  ];

  return (
    <section className="py-16 md:py-20 px-0 bg-[var(--ink)]">
      <div className="flex items-center justify-between px-5 md:px-10 mb-8">
        <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">
          Proyectos
        </p>
        <Link
          href="/proyectos"
          className="text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors"
        >
          Ver todos
        </Link>
      </div>

      <div className="flex gap-5 md:gap-6 overflow-x-auto px-5 md:px-10 pb-2 scrollbar-hide">
        {projects.map((project, i) => (
          <Link
            key={i}
            href={`/proyectos/${project.slug}`}
            className="group flex-shrink-0 w-[260px] md:w-[320px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <AnimatedImage
                src={project.src}
                alt={project.name}
                className="h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-4">
              <h3 className="font-heading text-lg text-white group-hover:text-[var(--sand)] transition-colors">
                {project.name}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.15em] text-white/40 mt-1">
                {project.location}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function MinimalCTA() {
  return (
    <section className="py-20 md:py-32 px-5 md:px-10 bg-[var(--paper)]">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)] mb-6">
          ¿Hablamos?
        </p>
        <h2 className="font-heading text-4xl md:text-6xl leading-[0.95] text-[var(--ink)]">
          Cuéntanos tu<br />
          <span className="italic">espacio</span>
        </h2>
        <Link
          href="/contacto"
          className="inline-block mt-10 md:mt-12 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)] hover:text-[var(--accent)] border-b border-[var(--line)] hover:border-[var(--accent)] pb-1 transition-all"
        >
          Iniciar conversación
        </Link>
      </div>
    </section>
  );
}

function StudioFooter() {
  return (
    <section className="py-12 px-5 md:px-10 border-t border-[var(--line)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-col gap-1">
          <p className="font-heading text-2xl text-[var(--ink)]">Atelier Norte</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-soft)]">
            Madrid · 2013
          </p>
        </div>

        <div className="flex gap-6 md:gap-8 text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)]">
          <Link href="/servicios" className="hover:text-[var(--accent)] transition-colors">
            Servicios
          </Link>
          <Link href="/proyectos" className="hover:text-[var(--accent)] transition-colors">
            Proyectos
          </Link>
          <Link href="/contacto" className="hover:text-[var(--accent)] transition-colors">
            Contacto
          </Link>
        </div>

        <p className="text-[9px] text-[var(--ink-soft)]/60">
          © 2024
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <HeroEditorial />
      <EditorialBlock />
      <AsymmetricGallery />
      <ImageQuote />
      <HorizontalScroll />
      <MinimalCTA />
      <StudioFooter />
    </div>
  );
}