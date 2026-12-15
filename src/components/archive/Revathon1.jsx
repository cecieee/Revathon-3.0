export default function Revathon1() {
  return (
    <section
      id="revathon-1"
      className="min-h-[82vh] bg-[#070708] text-white flex flex-col items-center justify-center px-6 py-24 text-center"
    >
      <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#bf2945] mb-4">
        Edition 01 // Archive
      </p>
      <h1 className="text-4xl sm:text-6xl font-bold tracking-wider uppercase mb-5">
        REV-A-THON <span className="text-[#bf2945]">1.0</span>
      </h1>
      <p className="max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed mb-10">
        The dedicated REV-A-THON 1.0 archive section will be added here soon. In
        the meantime, explore photos from the inaugural edition in the gallery
        or jump to REV-A-THON 2.0.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href="#gallery"
          className="px-6 py-3 rounded-full bg-gradient-to-b from-[#d4243f] to-[#a40d0d] text-white font-mono text-xs uppercase tracking-widest hover:brightness-110 transition"
        >
          View Gallery
        </a>
        <a
          href="#revathon-2"
          className="px-6 py-3 rounded-full border border-white/15 bg-white/5 text-zinc-200 font-mono text-xs uppercase tracking-widest hover:border-[#bf2945]/60 hover:text-white transition"
        >
          Explore REV-A-THON 2.0
        </a>
        <a
          href="#home"
          className="px-6 py-3 rounded-full border border-white/15 text-zinc-400 font-mono text-xs uppercase tracking-widest hover:text-white transition"
        >
          Back to 3.0
        </a>
      </div>
    </section>
  )
}
