import { CalendarCheck, ListChecks, MapPin, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/resuelto/FaqAccordion";
import { HomeServices, QuickServices } from "@/components/resuelto/HomeServices";
import { MainSearch } from "@/components/resuelto/MainSearch";
import { ResueltoLogo } from "@/components/resuelto/ResueltoLogo";
import { SiteHeader } from "@/components/resuelto/SiteHeader";
import { faqs, steps } from "@/data/home";
import { ProfessionalAccess } from "@/components/resuelto/ProfessionalAccess";
import styles from "./home.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const stepIcons = [Search, ListChecks, CalendarCheck];

export default function HomePage() {
  return (
    <div className="bg-white">
      <SiteHeader />
      <main id="contenido">
        <section className={styles.hero} aria-labelledby="headline">
          <div className={styles.photo}>
            <Image priority fill unoptimized src={`${basePath}/home/portada.webp`} alt="" />
          </div>
          <div className="relative mx-auto w-full max-w-7xl px-4 pb-9 sm:px-6 md:py-14 lg:px-8 xl:py-[72px]">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-600">
              <MapPin size={17} aria-hidden="true" /> Lima Metropolitana
            </p>
            <h1 id="headline" className={styles.headline}>
              Tu hogar, en<br />
              <span>buenas <span className={styles.underline}>manos.
                <svg aria-hidden="true" viewBox="0 0 240 18" preserveAspectRatio="none">
                  <path d="M2 14Q91 -7 227 6Q239 8 239 13Q236 15 227 14Q115 5 6 18Q0 18 2 14" fill="currentColor" />
                </svg>
              </span></span>
            </h1>
            <p className="mt-6 max-w-[29rem] text-base leading-relaxed text-neutral-700 md:max-w-[48%] lg:text-xl lg:leading-[1.5] xl:max-w-[510px]">
              Encuentra profesionales en tu distrito, compara precios y coordina el servicio que necesitas.
            </p>
            <div id="buscar" className="mt-7 max-w-[670px] lg:mt-8">
              <MainSearch compact />
            </div>
            <QuickServices />
          </div>
        </section>

        <HomeServices />

        <section id="como-funciona" className="bg-neutral-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <h2 className={styles.heading}>Cómo funciona Queda</h2>
            <ol className="mt-9 grid gap-8 md:grid-cols-3">
              {steps.map(({ title, text }, index) => {
                const Icon = stepIcons[index];
                return (
                  <li key={title} className="flex gap-4 md:block">
                    <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-600">
                      <Icon aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight md:mt-5">{index + 1}. {title}</h3>
                      <p className="mt-2 max-w-xs leading-7 text-neutral-600">{text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <section id="profesionales" className="flex flex-col items-start justify-between gap-6 rounded-xl bg-brand-700 p-7 text-white md:flex-row md:items-center lg:p-12">
            <div>
              <h2 className={styles.heading}>¿Ofreces servicios a domicilio?</h2>
              <p className="mt-3 max-w-xl leading-7 text-brand-100">Conecta con clientes de tu zona y revisa los detalles de cada trabajo antes de proponer un precio y un horario.</p>
            </div>
            <ProfessionalAccess />
          </section>
          <section id="preguntas" className="mt-16 grid gap-7 lg:mt-24 lg:grid-cols-[1fr_1.65fr]">
            <h2 className={styles.heading}>Preguntas frecuentes</h2>
            <FaqAccordion items={faqs} />
          </section>
        </div>
      </main>
      <footer className="border-t border-neutral-200 bg-neutral-50 py-9">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 text-sm sm:px-6 lg:px-8">
          <div>
            <div className="-ml-3 w-32"><ResueltoLogo compact /></div>
            <p className="mt-2 text-neutral-600">© 2026 Queda · Kenji Miyasato y David Chavez</p>
          </div>
          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-5 font-medium text-brand-600 [&>a:hover]:underline">
            <a href="#buscar">Buscar servicio</a>
            <Link href="/solicitudes/">Mis solicitudes</Link>
            <a href="#profesionales">Ofrecer servicios</a>
            <a href="#preguntas">Ayuda</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
