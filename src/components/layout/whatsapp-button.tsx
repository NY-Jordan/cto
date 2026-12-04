import { contactConfig } from "@/config/site";
import { ContactLink } from "@/components/shared/contact-link";

/** Bouton WhatsApp discret, affiché uniquement si un numéro officiel est configuré. */
export function WhatsAppButton() {
  if (!contactConfig.whatsapp) return null;
  return (
    <ContactLink
      channel="whatsapp"
      location="floating"
      href={`https://wa.me/${contactConfig.whatsapp}`}
      aria-label="Écrire à CTO sur WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white pr-4 pl-3 text-sm font-semibold text-navy-900 shadow-[0_8px_24px_-12px_rgba(11,25,44,0.35)] transition-colors hover:border-navy-900 sm:right-6 sm:bottom-6"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 fill-[#25D366]">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
      </svg>
      WhatsApp
    </ContactLink>
  );
}
