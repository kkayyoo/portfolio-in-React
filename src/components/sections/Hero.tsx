export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center max-w-2xl">
        <p className="text-sm uppercase tracking-widest text-[#b08070] mb-4">Front End Engineer</p>
        <h1 className="text-5xl md:text-6xl font-bold text-[#2d2d2d] mb-6">
          Hi, I'm Kay
        </h1>
        <p className="text-lg text-[#b08070] mb-10">
          I believe our lives deserve a better combination of modern technologies and human-centered creations.
        </p>
        <a
          href="#portfolio"
          className="inline-block bg-accent text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#c96a50] transition-colors"
        >
          View My Work
        </a>
      </div>
    </section>
  )
}
