import { matchProfessionals, type Professional } from "@/data/home";
import type { Offer, PublicProfessionalData, ServiceRequest } from "../types/request.types";

function isoAfter(minutes: number) {
  return new Date(Date.now() + minutes * 60_000).toISOString();
}

function publicProfessional(professional: Professional): PublicProfessionalData {
  return {
    id: professional.id,
    name: professional.name,
    initials: professional.initials,
    specialty: professional.specialty,
    rating: professional.rating,
    reviews: professional.reviews
  };
}

export const mockOfferService = {
  generateOffers(request: ServiceRequest): Offer[] {
    const selected = request.professional;
    const base = request.estimatedPrice.min;
    const directOffer: Offer =
      {
        id: `offer-${request.id}-fixed`,
        requestId: request.id,
        professional: selected,
        pricingType: "fixed_price",
        amount: base + 25,
        availability: "Hoy por la tarde",
        proposedDate: request.preferredDate,
        proposedTimeWindow: request.preferredTime,
        scopeIncluded: "Atención según el detalle de tu solicitud.",
        note: "Podemos confirmar los detalles por el chat antes de la visita.",
        etaLabel: "18 min aprox.",
        responseLabel: "Respondió en 8 min",
        status: "sent",
        createdAt: isoAfter(-8),
        expiresAt: isoAfter(180)
      };
    if (request.requestMode === "direct") return [directOffer];

    const alternatives = matchProfessionals(request.districtSlug, request.serviceSlug)
      .filter((option) => option.id !== selected.id)
      .slice(0, 2);
    const offers: Offer[] = [directOffer];
    for (const [index, professional] of alternatives.entries()) {
      const diagnostic = index === 1 && request.serviceKind === "home";
      offers.push({
        id: `offer-${request.id}-${professional.id}`,
        requestId: request.id,
        professional: publicProfessional(professional),
        pricingType: diagnostic ? "diagnostic_visit" : "price_range",
        ...(diagnostic ? { diagnosticFee: 40 } : { minAmount: base + 10 + index * 5, maxAmount: base + 65 }),
        availability: professional.availability,
        proposedDate: request.preferredDate,
        proposedTimeWindow: request.preferredTime,
        scopeIncluded: diagnostic ? "Visita de diagnóstico y cotización en el lugar." : "Servicio según el alcance y la duración acordados.",
        note: diagnostic ? "Confirma el alcance después de la revisión." : "El rango depende del tiempo que necesitemos.",
        etaLabel: professional.etaLabel,
        responseLabel: professional.responseTime,
        status: "sent",
        createdAt: isoAfter(-4 + index),
        expiresAt: isoAfter(240)
      });
    }
    return offers;
  },
  formatPrice(offer: Offer) {
    if (offer.pricingType === "fixed_price") return `S/ ${offer.amount}`;
    if (offer.pricingType === "price_range") return `S/ ${offer.minAmount} - S/ ${offer.maxAmount}`;
    return `Visita S/ ${offer.diagnosticFee}`;
  },
  pricingTypeLabel(offer: Offer) {
    if (offer.pricingType === "fixed_price") return "Precio fijo";
    if (offer.pricingType === "price_range") return "Rango de precio";
    return "Visita diagnóstica";
  }
};
