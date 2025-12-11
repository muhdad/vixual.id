import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="py-24 px-6 text-center border-t border-vixual-dark/5 mt-auto"
    >
      <div className="container mx-auto">
        {/* Headline */}
        <h2 className="text-5xl md:text-7xl font-bold text-vixual-red mb-8 leading-tight font-space">
          Let's create something <br /> extraordinary.
        </h2>

        {/* Email Link */}
        <a
          href="mailto:hello@vixual.id"
          className="text-2xl md:text-3xl font-medium border-b-2 border-black pb-1 hover:text-vixual-red hover:border-vixual-red transition"
        >
          admin@vixual.id
        </a>

        {/* Social Media */}
        <div className="mt-20 text-sm font-bold uppercase flex justify-center gap-8 text-vixual-dark/60 tracking-widest">
          <Link
            href="https://www.instagram.com/vixual.id?igsh=YmloNjZoaml4ODRr"
            className="hover:text-vixual-red transition"
          >
            Instagram
          </Link>
          <Link href="" className="hover:text-vixual-red transition">
            TikTok
          </Link>
        </div>

        {/* Copyright */}
        <p className="mt-8 text-xs text-vixual-dark/40 font-medium">
          &copy; {new Date().getFullYear()} Vixual Creative.
        </p>
      </div>
    </footer>
  );
}
