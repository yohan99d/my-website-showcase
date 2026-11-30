import { Link } from "@tanstack/react-router";
import { QrCode, Download } from "lucide-react";
import GlowBackground from "./GlowBackground";

function BrochureQR() {
  return (
    <section className="relative overflow-hidden bg-brand-blue px-5 py-16 text-white lg:py-20">
      <GlowBackground />
      <div className="custom-container relative z-10 grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <p className="eyebrow text-brand-green-light">Brochures</p>
          <h2 className="mt-4 font-gotham text-3xl font-black uppercase leading-[0.95] tracking-tight lg:text-5xl">
            Scan to get our <span className="gradient-text">brochures</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80">
            Point your phone camera at the code to open our brochure page, then download the company or restaurant audit brochure.
          </p>
          <Link
            to="/about"
            hash="brochures"
            className="mt-8 inline-flex items-center gap-2 bg-brand-green-light px-6 py-3 text-xs font-bold uppercase tracking-wider text-brand-blue transition-colors hover:bg-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" /> View brochures
          </Link>
        </div>
        <div className="mx-auto w-52 bg-white p-4 text-center text-brand-blue shadow-card">
          <img src="/brochure-qr.svg" alt="QR code linking to the brochure downloads" width={200} height={200} className="h-auto w-full" />
          <p className="mt-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider">
            <QrCode className="h-4 w-4" aria-hidden="true" /> Scan for brochures
          </p>
        </div>
      </div>
    </section>
  );
}

export default BrochureQR;
