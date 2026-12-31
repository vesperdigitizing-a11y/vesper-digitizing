import OptimizedImage from "./OptimizedImage";
import { Upload, Search, PenTool, ShieldCheck, Send, Smile } from "./icons";
import ScrollReveal from "./ScrollReveal";

const STEPS = [
  { icon: Upload, title: "Upload Artwork", desc: "Send us your logo or design in any format." },
  { icon: Search, title: "Analysis", desc: "Our experts analyze the artwork for best results." },
  { icon: PenTool, title: "Digitizing", desc: "We digitize with precision and industry standards." },
  { icon: ShieldCheck, title: "Quality Check", desc: "Every file goes through strict quality control." },
  { icon: Send, title: "Delivery", desc: "Receive your files in your desired format." },
  { icon: Smile, title: "Satisfaction", desc: "Your satisfaction is our ultimate success." },
];

const PRODUCTION_PHOTOS = [
  {
    src: "/images/aboutProductionBlack.webp",
    alt: "Multi-head embroidery machine stitching logos on black shirts",
  },
  {
    src: "/images/aboutProductionRed.webp",
    alt: "Embroidery machine stitching a white design on red garments",
  },
];

export default function AboutProcess() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#c8102e]">
              <span className="h-px w-6 bg-current opacity-60" />
              Our Process
              <span className="h-px w-6 bg-current opacity-60" />
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              From Artwork to <span className="text-gradient">Perfection</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-12 right-12 top-6 hidden h-px bg-gradient-to-r from-transparent via-[#c8102e]/40 to-transparent lg:block"
          />
          <ScrollReveal stagger className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {STEPS.map((s, idx) => (
              <div
                key={s.title}
                className="group relative flex flex-col items-center text-center"
              >
                <span className="pointer-events-none absolute top-0 h-12 w-12 rounded-full bg-[#c8102e]/0 blur-md transition-all duration-500 group-hover:bg-[#c8102e]/30 group-hover:scale-150" />
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#c8102e]/25 bg-white text-[#c8102e] transition-all duration-500 group-hover:scale-110 group-hover:border-[#c8102e] group-hover:shadow-[0_0_30px_-5px_rgba(200,16,46,0.6)]">
                  <s.icon className="h-5 w-5" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#c8102e] text-[10px] font-bold text-white shadow-md">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </span>
                <h3 className="mt-4 font-display text-sm font-bold text-[#1a1a1a] sm:text-base">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6b7280] sm:text-sm">
                  {s.desc}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>

        {/* Production floor: our files running on the machines */}
        <ScrollReveal>
          <div className="mt-16 text-center">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-3xl">
              From Our Files to the <span className="text-gradient">Machine</span>
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6b7280] sm:text-[15px]">
              Every file we digitize is built to run clean in production — fewer
              thread breaks, sharp details and consistent results across every
              head.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal stagger className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PRODUCTION_PHOTOS.map((photo) => (
            <div
              key={photo.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-[#e5e7eb] transition-all duration-500 hover:shadow-2xl hover:ring-[#c8102e]/30"
            >
              <OptimizedImage
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
