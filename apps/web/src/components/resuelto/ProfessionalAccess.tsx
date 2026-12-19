"use client";

import { ArrowRight } from "lucide-react";
import { AuthTriggerButton } from "@/features/auth/components/AuthTriggerButton";
import { useAuthModal } from "@/features/auth/hooks/useAuthModal";

export function ProfessionalAccess() {
  const { session } = useAuthModal();
  if (session) {
    return session.user.accountIntent === "professional"
      ? <p className="font-semibold text-brand-200">Cuenta profesional de prueba activa</p>
      : <p className="max-w-xs text-sm text-brand-100">Cierra tu sesión de cliente para registrarte como profesional.</p>;
  }

  return (
    <AuthTriggerButton auth={{ mode: "register", accountIntent: "professional" }}
      className="shrink-0 !rounded-full !bg-brand-200 !px-6 !py-4 !text-brand-700 hover:!bg-white">
      Ofrecer mis servicios <ArrowRight size={18} aria-hidden="true" />
    </AuthTriggerButton>
  );
}
