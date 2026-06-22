"use client";

import ContactForm from "./contact-form";
import { AnimatedImage } from "../components/AnimatedImage";

type Contact = {
  address: string;
  city: string;
  phone: string;
  email: string;
  schedule: string;
  metro: string;
};

export function ContactPageContent({ contact }: { contact: Contact }) {
  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <section className="relative h-[60vh] min-h-[450px]">
        <AnimatedImage src="/images/hero.jpg" alt="Contacto" className="h-full" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 pb-16 px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-3">Contacto</p>
          <h1 className="font-heading text-5xl md:text-7xl text-white leading-[0.9] tracking-wide">
            Conversemos
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-[var(--ink-soft)] mb-12">
            Estamos disponibles para una primera reunión sin compromiso. Nos cuentas tu idea y te orientamos sobre viabilidad, presupuesto y próximos pasos.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            <div>
              <ContactForm />
            </div>

            <div className="space-y-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] mb-2">Oficina</p>
                <p className="text-lg">{contact.address}</p>
                <p className="text-lg">{contact.city}</p>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] mb-2">Contacto directo</p>
                <p className="text-lg">
                  <a href={`tel:${contact.phone}`} className="hover:text-[var(--accent)] transition-colors">
                    {contact.phone}
                  </a>
                </p>
                <p className="text-lg">
                  <a href={`mailto:${contact.email}`} className="hover:text-[var(--accent)] transition-colors">
                    {contact.email}
                  </a>
                </p>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] mb-2">Horario</p>
                <p className="text-lg">{contact.schedule}</p>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] mb-2">Transporte</p>
                <p className="text-lg">{contact.metro}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-10 border-t border-[var(--line)]">
        <div className="max-w-7xl mx-auto">
          <div className="relative aspect-[16/9] bg-[var(--sand)]">
            <div className="absolute inset-0 flex items-center justify-center text-[var(--ink-soft)]">
              <p className="text-sm">Mapa — {contact.address}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}