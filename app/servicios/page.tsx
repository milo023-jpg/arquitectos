import Image from "next/image";
import Link from "next/link";
import { faqs, services } from "../site-data";
import { AnimatedImage } from "../components/AnimatedImage";

const serviceImages: Record<string, string> = {
  residencial: "/images/projects/casa-roble-1.jpg",
  comercial: "/images/projects/mercamino-1.jpg",
  rehabilitacion: "/images/projects/loft-beatriz-1.jpg",
  consultoria: "/images/hero.jpg",
};

export const metadata = {
  title: "Servicios | Atelier Norte",
  description: "Servicios de arquitectura: residencial, comercial, rehabilitación y consultoría. Precios y procesos.",
};

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <section className="relative h-[70vh] min-h-[500px]">
        <AnimatedImage src="/images/hero.jpg" alt="Servicios" className="h-full" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 pb-16 px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-3">Servicios</p>
          <h1 className="font-heading text-5xl md:text-7xl text-white leading-[0.9] tracking-wide">
            Acompañamiento<br /><span className="italic font-light">integral</span>
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-sm leading-relaxed text-[var(--ink-soft)]">
            Ofrecemos diferentes formatos según tus necesidades: desde consultoría puntual
            hasta proyecto completo con dirección de obra.
          </p>
        </div>
      </section>

      {services.map((service, index) => (
        <section key={service.slug} className={`py-16 md:py-24 px-6 md:px-10 ${index % 2 === 1 ? "bg-[var(--paper-soft)]" : ""}`}>
          <div className="max-w-7xl mx-auto">
            <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className={`${index % 2 === 0 ? "md:col-span-7" : "md:col-span-5 md:order-2"}`}>
                <AnimatedImage
                  src={serviceImages[service.slug] || "/images/hero.jpg"}
                  alt={service.title}
                  className="aspect-[4/5] md:aspect-[3/4]"
                />
              </div>
              <div className={`${index % 2 === 0 ? "md:col-span-5" : "md:col-span-6 md:order-1 md:pl-8"}`}>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)] mb-3">{service.slug}</p>
                <h2 className="font-heading text-3xl md:text-4xl leading-[0.95]">{service.title}</h2>
                <p className="text-sm text-[var(--ink-soft)] mt-2">{service.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">{service.description}</p>

                <div className="mt-6 pt-6 border-t border-[var(--line)]">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] mb-3">Qué incluye</p>
                  <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                    {service.includes.join(" · ")}
                  </p>
                </div>

                {service.example && (
                  <p className="mt-4 italic text-sm text-[var(--ink-soft)]">"{service.example}"</p>
                )}

                <div className="mt-6">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)]">Desde</p>
                  <p className="font-heading text-2xl text-[var(--accent)]">{service.priceRange}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 md:py-24 px-6 md:px-10 bg-[var(--paper-soft)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)] mb-12">Preguntas frecuentes</p>
          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-[var(--line)] pb-6">
                <h3 className="font-heading text-lg">{faq.question}</h3>
                <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--ink-soft)] mb-6">¿Dudas?</p>
          <h2 className="font-heading text-3xl md:text-4xl">Te orientamos</h2>
          <Link href="/contacto" className="inline-block mt-8 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)] hover:text-[var(--accent)] border-b border-[var(--line)] hover:border-[var(--accent)] pb-1 transition-all">
            Pedir orientación
          </Link>
        </div>
      </section>
    </div>
  );
}