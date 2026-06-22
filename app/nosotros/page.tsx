import Image from "next/image";
import Link from "next/link";
import { awards, process, studio, team } from "../site-data";
import { AnimatedImage } from "../components/AnimatedImage";

export const metadata = {
  title: "Nosotros | Atelier Norte",
  description: "Equipo, filosofía y metodología del estudio. Atelier Norte - arquitectura residencial y comercial en Madrid.",
};

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <section className="relative h-[70vh] min-h-[500px]">
        <AnimatedImage src="/images/hero.jpg" alt="Estudio" className="h-full" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 pb-16 px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-3">Nosotros</p>
          <h1 className="font-heading text-5xl md:text-7xl text-white leading-[0.9] tracking-wide">
            Estudio con<br /><span className="italic font-light">rigor técnico</span>
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-3xl">
          <p className="text-sm leading-relaxed text-[var(--ink-soft)]">
            {studio.name} nace para unir arquitectura, narrativa de marca y habitabilidad.
            Trabajamos desde el contexto y la luz para producir espacios atemporales, funcionales y
            emocionalmente memorables.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">
            Founded in {studio.founded}, el estudio se ha especializado en tres áreas:
            vivienda unifamiliar, rehabilitación de edificaciones existentes, y espacios comerciales.
            Cada proyecto es una oportunidad para mejorar la vida cotidiana de
            quienes habitan los espacios.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10 bg-[var(--paper-soft)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {team.map((member, i) => (
              <div key={member.name} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
                <div className="relative aspect-[3/4]">
                  <AnimatedImage src={member.image} alt={member.name} className="h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-heading text-xl text-white">{member.name}</h3>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-white/60 mt-1">{member.role}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-[var(--ink-soft)] leading-relaxed max-w-xs">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)] mb-12">Proceso</p>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {process.map((step, i) => (
              <div key={step.step} className="relative">
                <div className="mb-4">
                  <span className="font-heading text-4xl text-[var(--sand)]/30">{step.step}</span>
                </div>
                <h3 className="font-heading text-lg">{step.title}</h3>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] mt-1">{step.duration}</p>
                <p className="mt-3 text-sm text-[var(--ink-soft)] leading-relaxed">{step.description}</p>
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-2 right-0 w-full h-[1px] bg-[var(--line)]" style={{ width: "calc(100% - 2rem)" }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10 bg-[var(--ink)]">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 mb-12">Reconocimientos</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award) => (
              <div key={award.title} className="border-l border-white/10 pl-6">
                <p className="font-heading text-xl text-white">{award.title}</p>
                <p className="text-sm text-white/60 mt-1">{award.project}</p>
                {"publication" in award && (
                  <p className="text-xs text-white/40 mt-1">{(award as { publication?: string }).publication}</p>
                )}
                <p className="text-xs text-white/40 mt-1">{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)] mb-6">¿Trabajos juntos?</p>
          <h2 className="font-heading text-3xl md:text-4xl">Estamos disponibles</h2>
          <Link href="/contacto" className="inline-block mt-8 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)] hover:text-[var(--accent)] border-b border-[var(--line)] hover:border-[var(--accent)] pb-1 transition-all">
            Agendar reunión
          </Link>
        </div>
      </section>
    </div>
  );
}