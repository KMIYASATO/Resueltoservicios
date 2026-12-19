"use client";

import { useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";

export function ResultsLink() {
  const params = useSearchParams();
  const query = new URLSearchParams();
  for (const key of ["categoria", "servicio", "distrito"]) {
    const value = params.get(key);
    if (value) query.set(key, value);
  }
  return (
    <ButtonLink href={query.has("servicio") ? `/resultados/?${query}` : "/#buscar"} variant="secondary">
      {query.has("servicio") ? "Ver resultados" : "Buscar servicio"}
    </ButtonLink>
  );
}
