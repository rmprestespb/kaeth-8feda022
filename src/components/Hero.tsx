import heroFundo from "@/assets/hero-kaeth-fundo.png";
const Hero=()=>(
<section id="inicio" className="relative w-full overflow-hidden" style={{height:"100svh",background:"radial-gradient(90% 80% at 80% 20%,rgba(14,165,233,.18),transparent 55%),radial-gradient(60% 60% at 12% 85%,rgba(245,158,11,.12),transparent 55%),#0B1220"}}>
<img src={heroFundo} alt="" className="absolute left-[4%] bottom-[4%] h-[80%] w-auto max-w-none" style={{maskImage:"radial-gradient(ellipse 88% 88% at 46% 52%,#000 62%,transparent 98%)",WebkitMaskImage:"radial-gradient(ellipse 88% 88% at 46% 52%,#000 62%,transparent 98%)"}}/>
<div className="relative z-10 h-full grid md:grid-cols-2 items-center" style={{marginLeft:"9%",marginRight:"19%",paddingTop:"6%"}}>
<div className="hidden md:block"/>
<div className="flex flex-col items-center md:items-start text-center md:text-left pt-20">
<div className="px-4 py-2 rounded-full border text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-white/85" style={{borderColor:"rgba(245,158,11,.55)",background:"rgba(17,24,39,.55)"}}>Marketing Digital • Sites • Performance</div>
<p className="mt-6 text-xs tracking-[0.45em] uppercase text-white/60">Agência</p>
<h1 className="mt-3 font-bold leading-[1.04] text-white" style={{fontFamily:"'Space Grotesk',system-ui,sans-serif",fontSize:"clamp(38px,4.4vw,64px)"}}>Sua marca com<br/><span style={{color:"#F59E0B"}}>presença de</span> <span style={{color:"#0EA5E9"}}>verdade</span></h1>
<p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-white/70">Criamos sites, campanhas e identidade visual para empresas que querem ser lembradas. Estratégia, design e tecnologia no mesmo lugar.</p>
<div className="flex flex-wrap justify-center md:justify-start gap-4 mt-7">
<a href="#contato" className="px-8 py-4 rounded-full font-extrabold text-sm tracking-wide uppercase" style={{background:"#F59E0B",color:"#111827",boxShadow:"0 14px 36px rgba(245,158,11,.35)"}}>Começar um projeto</a>
<a href="#portfolio" className="px-8 py-4 rounded-full font-bold text-sm tracking-wide uppercase text-white border border-white/25 bg-white/[0.06] backdrop-blur">Ver portfólio</a>
</div>
<div className="flex flex-wrap justify-center md:justify-start gap-2 mt-5 text-xs sm:text-sm text-white/85">
<span className="bg-white/[0.06] border border-white/10 px-3 py-2 rounded-full">✓ Site <b style={{color:"#F59E0B"}}>R$ 99,90/mês</b></span>
<span className="bg-white/[0.06] border border-white/10 px-3 py-2 rounded-full">✓ WhatsApp integrado</span>
<span className="bg-white/[0.06] border border-white/10 px-3 py-2 rounded-full">✓ Suporte</span>
</div>
</div></div></section>);
export default Hero;
