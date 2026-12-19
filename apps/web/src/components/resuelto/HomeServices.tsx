"use client";

import { ArrowRight, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { SERVICE_SELECTED_EVENT, serviceCategories, serviceOptions } from "@/data/serviceCatalog";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const featuredSlugs = ["casa", "electricidad", "jardineria", "cerrajeria", "electrodomesticos", "tapiceria"];
const featured = featuredSlugs.flatMap((slug) => serviceOptions.filter((service) => service.slug === slug));

export function selectService(slug: string) {
  const service = serviceOptions.find((item) => item.slug === slug);
  if (!service) return;
  const search = document.getElementById("buscar");
  const bounds = search?.getBoundingClientRect();
  if (bounds && (bounds.top < 90 || bounds.bottom > window.innerHeight)) {
    search?.scrollIntoView({ block: "center", behavior: "instant" });
  }
  window.dispatchEvent(new CustomEvent(SERVICE_SELECTED_EVENT, {
    detail: { serviceSlug: slug, categorySlug: service.categorySlug, categoryLabel: service.categoryLabel, serviceLabel: service.label }
  }));
}

export function QuickServices() {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-700">
      <span className="mr-1 hidden font-medium sm:block">Prueba con</span>
      {featured.slice(0, 3).map(({ slug, label, icon: Icon }) => (
        <button type="button" key={slug} onClick={() => selectService(slug)}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-brand-600/20 bg-white/50 px-2.5 text-xs font-medium transition-colors hover:border-brand-600 hover:bg-white sm:px-3.5 sm:text-sm">
          <Icon size={15} className="text-brand-600" aria-hidden="true" /> {slug === "casa" ? "Limpieza" : label}
        </button>
      ))}
    </div>
  );
}

export function HomeServices() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section id="servicios" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14" aria-labelledby="services-title">
      <div className="mb-6 flex items-center justify-between gap-2">
        <h2 id="services-title" className="font-display text-2xl font-bold tracking-[-0.04em] sm:text-[34px] sm:leading-tight">Servicios destacados</h2>
        <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}
          className="flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline sm:text-base">
          Ver todos <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-4 xl:gap-x-5">
        {featured.map(({ slug, label }) => (
          <button type="button" key={slug} onClick={() => selectService(slug)} className="group min-w-0 rounded-lg text-left">
            <span className="relative block aspect-[1.12] overflow-hidden rounded-lg bg-neutral-100">
              <Image fill unoptimized alt="" src={`${basePath}/home/${slug}.webp`}
                className="object-cover transition-transform duration-300 group-hover:scale-105" />
            </span>
            <span className="mt-3 flex items-center justify-between gap-1 text-[13px] font-semibold tracking-tight min-[375px]:text-[15px] group-hover:text-brand-600 xl:text-base">
              {slug === "casa" ? "Limpieza de casa" : label}
              <ChevronRight size={17} aria-hidden="true" className="hidden shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5 xl:block" />
            </span>
          </button>
        ))}
      </div>

      <dialog ref={dialog} aria-labelledby="catalog-title" className="m-auto max-h-[85dvh] w-[min(820px,94vw)] overscroll-contain rounded-xl bg-white text-brand-700 shadow-lg backdrop:bg-brand-700/50"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="sticky top-0 flex items-center justify-between bg-white px-5 py-3 sm:px-8">
          <h2 id="catalog-title" className="text-xl font-bold tracking-tight">Todos los servicios</h2>
          <button type="button" aria-label="Cerrar catálogo" className="grid size-11 place-items-center rounded-full hover:bg-neutral-100" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <div className="grid gap-5 px-5 pb-7 sm:grid-cols-3 sm:px-8">
          {serviceCategories.map((category) => (
            <section key={category.slug}>
              <h3 className="mb-1 rounded-md bg-brand-100 px-3 py-2 font-bold text-brand-600">{category.label}</h3>
              {category.services.map(({ slug, label, icon: Icon }) => (
                <button key={slug} type="button" className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-sm hover:bg-neutral-100"
                  onClick={() => { dialog.current?.close(); selectService(slug); }}>
                  <Icon size={18} aria-hidden="true" /> {label}
                </button>
              ))}
            </section>
          ))}
        </div>
      </dialog>
    </section>
  );
}
