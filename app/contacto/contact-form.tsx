"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  if (formSubmitted) {
    return (
      <div className="py-8 border-b border-[var(--line)]">
        <h2 className="font-heading text-2xl">Mensaje recibido</h2>
        <p className="mt-4 text-sm text-[var(--ink-soft)]">
          Gracias por contactar. Respondemos en menos de 24 horas hábiles.
        </p>
        <button
          onClick={() => setFormSubmitted(false)}
          className="mt-4 text-sm text-[var(--accent)] hover:underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="block" htmlFor="nombre">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] block mb-2">Nombre completo *</span>
          <input
            id="nombre"
            name="nombre"
            required
            className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--accent)] transition-colors"
            placeholder="Ana López"
          />
        </label>
        <label className="block" htmlFor="email">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] block mb-2">Correo electrónico *</span>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--accent)] transition-colors"
            placeholder="ana@empresa.com"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="block" htmlFor="telefono">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] block mb-2">Teléfono</span>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--accent)] transition-colors"
            placeholder="+34 600 000 000"
          />
        </label>
        <label className="block" htmlFor="tipo">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] block mb-2">Tipo de proyecto</span>
          <select
            id="tipo"
            name="tipo"
            className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--accent)] transition-colors"
            defaultValue=""
          >
            <option value="" disabled>Selecciona una opción</option>
            <option>Arquitectura residencial</option>
            <option>Espacio comercial</option>
            <option>Rehabilitación</option>
            <option>Consultoría</option>
            <option>Otro</option>
          </select>
        </label>
      </div>

      <label className="block" htmlFor="presupuesto">
        <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] block mb-2">Presupuesto orientativo</span>
        <select
          id="presupuesto"
          name="presupuesto"
          className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--accent)] transition-colors"
          defaultValue=""
        >
          <option value="" disabled>Selecciona una opción</option>
          <option>Menos de 60.000€</option>
          <option>60.000€ - 120.000€</option>
          <option>120.000€ - 250.000€</option>
          <option>Más de 250.000€</option>
          <option>No tengo claro</option>
        </select>
      </label>

      <label className="block" htmlFor="mensaje">
        <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] block mb-2">Cuéntanos tu proyecto *</span>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={4}
          className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--accent)] transition-colors resize-none"
          placeholder="Descripción del proyecto, ubicación aproximada y plazos deseados..."
        />
      </label>

      <button
        type="submit"
        className="text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)] hover:text-[var(--accent)] border-b border-[var(--line)] hover:border-[var(--accent)] pb-1 transition-all cursor-pointer"
      >
        Enviar solicitud
      </button>

      <p className="text-xs text-[var(--ink-soft)]">Respondemos en menos de 24 horas hábiles</p>
    </form>
  );
}