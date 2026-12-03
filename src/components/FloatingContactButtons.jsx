const contactPhone = "+918149959077";
const whatsappNumber = contactPhone.replace(/\D/g, "");

export default function FloatingContactButtons() {
  return (
    <div
      aria-label="Quick contact"
      className="fixed right-4 bottom-5 z-40 flex flex-col items-center gap-4 sm:right-6 sm:bottom-6"
    >
      <a
        aria-label="Chat with us on WhatsApp"
        className="whatsapp-wave relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/20 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700"
        href={`https://wa.me/${whatsappNumber}`}
        rel="noreferrer"
        target="_blank"
        title="Chat on WhatsApp"
      >
        <svg
          aria-hidden="true"
          className="relative z-10 h-7 w-7"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12.04 2a9.9 9.9 0 0 0-8.45 15.06L2.3 22l5.08-1.33A9.93 9.93 0 1 0 12.04 2Zm0 18.03a8.08 8.08 0 0 1-4.12-1.13l-.3-.18-3.02.8.81-2.95-.2-.3a8.1 8.1 0 1 1 6.83 3.76Zm4.44-6.07c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </a>
      <a
        aria-label={`Call the hospital at ${contactPhone}`}
        className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/25 transition hover:scale-105 hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        href={`tel:${contactPhone}`}
        title="Call the hospital"
      >
        <svg
          aria-hidden="true"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M7.5 3.5h-3A1.5 1.5 0 0 0 3 5c0 8.8 7.2 16 16 16a1.5 1.5 0 0 0 1.5-1.5v-3l-4.2-1.4-2 2a14 14 0 0 1-6.4-6.4l2-2L8.5 3.5h-1Z" />
        </svg>
      </a>
    </div>
  );
}
