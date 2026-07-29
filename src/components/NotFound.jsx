const WHATSAPP_LINK = "https://wa.me/2348054104962";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#f8faf6] px-4">
      <div className="text-center max-w-md">
        <h1 className="font-heading text-[8rem] sm:text-[10rem] font-black text-[#2E7D32] leading-none">
          404
        </h1>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#02254b] mt-4">
          Page Not Found
        </h2>
        <p className="text-gray-500 mt-3 text-base sm:text-lg">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/"
            className="inline-block bg-[#2E7D32] text-white font-bold px-6 py-3 rounded-full hover:bg-[#1b5e20] transition-colors"
          >
            Go Home
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] text-white font-bold px-6 py-3 rounded-full hover:bg-[#1eba57] transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
