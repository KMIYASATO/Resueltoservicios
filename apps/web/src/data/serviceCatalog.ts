import { Armchair, BriefcaseBusiness, Building2, Car, GraduationCap, House, KeyRound, Languages, Music2, PanelsTopLeft, School, Sparkles, Sprout, WashingMachine, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { districts, services } from "./home";

export type ServiceCategory = {
  label: string;
  slug: string;
  sheetTitle: string;
  color: string;
  icon: LucideIcon;
  services: Array<{
    label: string;
    slug: string;
    icon: LucideIcon;
  }>;
};

const serviceIcons: Record<string, LucideIcon> = {
  Armchair, BriefcaseBusiness, Building2, Car, House, KeyRound, Languages, Music2,
  PanelsTopLeft, School, Sparkles, Sprout, WashingMachine, Zap
};

const categories = [
  {
    label: "Clases",
    slug: "clases",
    sheetTitle: "Clases",
    color: "#F18D9E",
    icon: GraduationCap
  },
  {
    label: "Limpieza",
    slug: "limpieza",
    sheetTitle: "Servicios de Limpieza",
    color: "#98DBC6",
    icon: Sparkles
  },
  {
    label: "Hogar",
    slug: "hogar",
    sheetTitle: "Servicios de Hogar",
    color: "#5BC8AC",
    icon: House
  }
];

export const serviceCategories: ServiceCategory[] = categories.map((category) => ({
  ...category,
  services: services
    .filter((service) => service.category === category.label)
    .map(({ name, slug, icon }) => ({ label: name, slug, icon: serviceIcons[icon] ?? category.icon }))
}));

export const enabledDistricts = districts
  .filter((district) => district.enabled)
  .map(({ name, slug }) => ({ label: name, slug }));

export const serviceOptions = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({
    label: service.label,
    searchLabel: category.slug === "limpieza" ? `Limpieza de ${service.label.toLowerCase()}` : service.label,
    slug: service.slug,
    categoryLabel: category.label,
    categorySlug: category.slug,
    icon: service.icon
  }))
);

export const SERVICE_SELECTED_EVENT = "resuelto:service-selected";

export type ServiceSelectedDetail = {
  categorySlug: string;
  categoryLabel: string;
  serviceSlug: string;
  serviceLabel: string;
};
