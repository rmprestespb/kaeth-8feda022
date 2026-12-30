const VideoInstitucional = () => (
  <section className="bg-[#0B1220] px-6 py-16">
    <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
      <div className="text-center md:text-left">
        <h2 className="text-4xl font-bold text-white md:text-5xl">Conheça a <span className="text-amber-400">Kaeth</span></h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-300">Sites, marketing, automação e marca no topo. Assista ao vídeo institucional e veja como a sua empresa pode aparecer de verdade.</p>
        <a href="https://wa.me/5546999350070" target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-amber-400 px-6 py-3 font-bold text-[#0B1220]">Falar no WhatsApp</a>
      </div>
      <video src="/kaeth-institucional.mp4" controls playsInline preload="metadata" className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-3xl border-2 border-amber-400 object-cover shadow-2xl" />
    </div>
  </section>
);
export default VideoInstitucional;
