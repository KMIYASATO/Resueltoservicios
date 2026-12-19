"use client";

import { BriefcaseBusiness, Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AuthTriggerButton } from "@/features/auth/components/AuthTriggerButton";
import { useAuthModal } from "@/features/auth/hooks/useAuthModal";
import { ResueltoLogo } from "./ResueltoLogo";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#preguntas", label: "Preguntas frecuentes" }
];

export function SiteHeader() {
  const { session, signOut } = useAuthModal();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-neutral-950/5 bg-white"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <div className="mx-auto flex h-[68px] max-w-7xl items-center gap-2 px-4 sm:px-6 lg:h-20 lg:gap-8 lg:px-8 xl:gap-14">
        <div className="-ml-3 w-28 shrink-0 min-[375px]:w-32 sm:-ml-4 sm:w-[158px]" onClick={() => setOpen(false)}>
          <ResueltoLogo compact />
        </div>
        <button ref={toggle} type="button" className="order-last grid size-11 place-items-center rounded-full hover:bg-brand-100 lg:hidden"
          aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" aria-label="Navegación principal"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-white px-5 pb-4 text-[15px] font-medium shadow-md lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:gap-6 lg:p-0 lg:shadow-none xl:gap-9`}>
          {links.map(({ href, label }) => (
            <a key={href} className="py-3 hover:text-brand-600 hover:underline hover:underline-offset-4" href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#profesionales" className="flex items-center gap-2 py-3 font-semibold text-brand-600 hover:underline hover:underline-offset-4 lg:ml-auto" onClick={() => setOpen(false)}>
            <BriefcaseBusiness aria-hidden="true" size={18} /> Ofrecer servicios
          </a>
          {session && <button type="button" onClick={() => { setOpen(false); void signOut(); }} className="py-3 text-left lg:hidden">Cerrar sesión</button>}
        </nav>
        {session ? (
          <div className="ml-auto flex items-center gap-4 text-sm font-semibold">
            <Link className="text-brand-600 hover:underline" href="/solicitudes/">Mis solicitudes</Link>
            <button type="button" onClick={signOut} className="hidden rounded-full bg-brand-600 px-5 py-3 text-white lg:block">Salir</button>
          </div>
        ) : (
          <AuthTriggerButton auth={{ mode: "login" }} onClick={() => setOpen(false)}
            className="ml-auto whitespace-nowrap !rounded-full !px-3 !shadow-none sm:!px-6 sm:!text-[15px]">
            <UserRound size={18} className="hidden sm:block" aria-hidden="true" /> Iniciar sesión
          </AuthTriggerButton>
        )}
      </div>
    </header>
  );
}
