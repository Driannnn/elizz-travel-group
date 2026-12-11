import { MessageCircle } from "lucide-react";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Konsultasi WhatsApp ${COMPANY_INFO.brandName} (${COMPANY_INFO.phoneDisplay})`}
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-gold-accent/70 bg-emerald-deep px-4 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-emerald-forest sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 text-gold-light" aria-hidden="true" />
      <span className="hidden sm:inline">Konsultasi WhatsApp</span>
    </a>
  );
}
