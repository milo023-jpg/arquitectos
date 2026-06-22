"use client";

import Link from "next/link";
import { useState } from "react";

type Project = {
  slug: string;
  name: string;
  type: string;
  year: string;
  location: string;
  area: string;
  images: string[];
};

const filterOptions = [
  { value: "all", label: "Todos" },
  { value: "Residencial", label: "Residencial" },
  { value: "Comercial", label: "Comercial" },
  { value: "Interiorismo", label: "Interiorismo" },
  { value: "Cultural", label: "Cultural" },
];

export function FilterableGrid({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.type === activeFilter);

  return (
    <>
      <section className="py-8 px-6 md:px-10 border-b border-[var(--line)]">
        <div className="flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.15em] text-[var(--ink-soft)]">
          {filterOptions.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`transition-colors ${
                activeFilter === filter.value 
                  ? "text-[var(--ink)] border-b border-[var(--ink)]" 
                  : "hover:text-[var(--ink)]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/proyectos/${project.slug}`}
                className={`group block ${i === 0 ? "md:col-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/9]" : "aspect-[3/4]"}`}>
                  <img
                    src={project.images[0]}
                    alt={project.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                <div className="mt-3">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--ink-soft)] group-hover:text-[var(--accent)] transition-colors">
                    {project.type} · {project.year}
                  </p>
                  <h2 className="font-heading text-xl mt-1 group-hover:text-[var(--accent)] transition-colors">
                    {project.name}
                  </h2>
                  <p className="text-xs text-[var(--ink-soft)] mt-1">
                    {project.location} · {project.area} m2
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}