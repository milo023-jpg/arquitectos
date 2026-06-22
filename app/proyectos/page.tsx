import Link from "next/link";
import { projects } from "../site-data";
import { AnimatedImage } from "../components/AnimatedImage";
import { FilterableGrid } from "./FilterableGrid";

export const metadata = {
  title: "Proyectos | Atelier Norte",
  description: "Portfolio de proyectos residenciales, comerciales y rehabilitaciones. Descubre nuestro trabajo.",
};

export default function ProyectosPage() {
  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <section className="relative h-[60vh] min-h-[450px]">
        <AnimatedImage src="/images/hero.jpg" alt="Proyectos" className="h-full" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 pb-16 px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-3">Portfolio</p>
          <h1 className="font-heading text-5xl md:text-7xl text-white leading-[0.9] tracking-wide">
            {projects.length} proyectos
          </h1>
          <p className="mt-2 text-white/60 text-sm max-w-md">
            Cada proyecto es único porque parte de un programa de necesidades específico.
          </p>
        </div>
      </section>

      <FilterableGrid projects={projects} />

      <section className="py-16 md:py-24 px-6 md:px-10 bg-[var(--paper-soft)]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)] mb-6">¿Tienes un proyecto?</p>
          <h2 className="font-heading text-3xl md:text-4xl">Cuéntanos tu idea</h2>
          <Link href="/contacto" className="inline-block mt-8 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)] hover:text-[var(--accent)] border-b border-[var(--line)] hover:border-[var(--accent)] pb-1 transition-all">
            Comentar proyecto
          </Link>
        </div>
      </section>
    </div>
  );
}