import mascoteHero from "@/assets/mascote-techwear.webp";
const Hero=()=>(
<section id="inicio" className="relative min-h-screen flex items-center overflow-hidden px-5 sm:px-8 pt-28 pb-12" style={{background:"radial-gradient(90% 70% at 85% 20%, rgba(14,165,233,.22), transparent 55%), radial-gradient(70% 60% at 10% 90%, rgba(245,158,11,.14), transparent 55%), linear-gradient(135deg,#111827 0%,#0B1220 55%,#111827 100%)"}}>
<div className="absolute inset-0 opacity-[.18]" style={{backgroundImage:"linear-gradient(rgba(14,165,233,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,.12) 1px,transparent 1px)",backgroundSize:"64px 64px",maskImage:"radial-gradient(80% 65% at 50% 35%,#000,transparent 82%)"}} aria-hidden="true"/>
<div className="container mx-auto relative z-10 grid md:grid-cols-2 items-center gap-10">
<div className="relative flex justify-center">
<span aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-black leading-none select-none" style={{fontSize:"clamp(520px,55vw,860px)",color:"transparent",WebkitTextStroke:"3px rgba(14,165,233,.75)",textShadow:"0 0 55px rgba(14,165,233,.45)"}}>K</span>
<div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[62%] h-8 rounded-full blur-xl" style={{background:"rgba(0,0,0,.75)"}}/>
<img src={mascoteHero} alt="Mascote TH da Agência Kaeth" className="relative w-[320px] sm:w-[440px] lg:w-[560px] h-auto" style={{mixBlendMode:"screen",filter:"drop-shadow(0 24px 45px rgba(0,0,0,.65))"}}/>
</div>
<div className="flex flex-col items-center md:items-start text-center md:text-left">
<div className="px-4 py-2 rounded-full border text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-white/85" style={{borderColor:"rgba(245,158,11,.55)",background:"rgba(17,24,39,.55)"}}>Marketing Digital • Sites • Performance</div>
<p className="mt-7 text-xs tracking-[0.45em] uppercase text-white/60">Agência Kaeth</p>
<h1 className="mt-3 font-bold leading-[1.04] text-white" style={{fontFamily:"'Space Grotesk',system-ui,sans-serif",fontSize:"clamp(42px,5.2vw,76px)"}}>Sua marca com <span style={{color:"#F59E0B"}}>presença de</span> <span style={{color:"#0EA5E9"}}>verdade</span></h1>
<p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-white/70" style={{fontFamily:"Inter,system-ui,sans-serif"}}>Criamos sites, campanhas e identidade visual para empresas que querem ser lembradas. Estratégia, design e tecnologia no mesmo lugar.</p>
<div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
<a href="#contato" className="px-8 py-4 rounded-full font-extrabold text-sm tracking-wide uppercase transition hover:brightness-110 hover:-translate-y-0.5" style={{background:"#F59E0B",color:"#111827",boxShadow:"0 14px 36px rgba(245,158,11,.35)"}}>Começar um projeto</a>
<a href="#portfolio" className="px-8 py-4 rounded-full font-bold text-sm tracking-wide uppercase text-white border border-white/25 bg-white/[0.06] backdrop-blur transition hover:bg-white/[0.12]">Ver portfólio</a>
</div>
<div className="flex flex-wrap justify-center md:justify-start gap-2 mt-6 text-xs sm:text-sm text-white/85">
<span className="bg-white/[0.06] border border-white/10 px-3 py-2 rounded-full">✓ Site <b style={{color:"#F59E0B"}}>R$ 99,90/mês</b></span>
<span className="bg-white/[0.06] border border-white/10 px-3 py-2 rounded-full">✓ WhatsApp integrado</span>
<span className="bg-white/[0.06] border border-white/10 px-3 py-2 rounded-full">✓ Suporte</span>
</div>
</div></div></section>);
export default Hero;
