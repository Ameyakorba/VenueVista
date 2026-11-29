export default function Footer() {
  return (
    <>
      <section className="bg-gold py-16 text-center text-navy">
        <h2 className="mx-auto max-w-2xl px-5 font-serif text-3xl sm:text-4xl">Ready to book the perfect venue?</h2>
        <a href="#explorer" className="mt-6 inline-block rounded-full bg-navy px-8 py-3 font-semibold text-white">Start exploring</a>
      </section>
      <footer className="bg-navy py-10 text-center text-sm text-white/70">
        <p className="font-serif text-xl text-white">Venue<span className="text-gold">Vista</span></p>
        <p className="mt-2">© {new Date().getFullYear()} VenueVista. Sample project for assessment purposes.</p>
      </footer>
    </>
  );
}