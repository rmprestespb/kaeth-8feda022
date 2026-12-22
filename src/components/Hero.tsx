import heroKaeth from "@/assets/hero-kaeth-hd.webp";
const Hero=()=>(
<section id="inicio" className="relative w-full overflow-hidden pt-20" style={{background:"#111827"}}>
<div className="relative w-full">
<img src={heroKaeth} alt="Agência Kaeth — Sua marca com presença de verdade" className="block w-full h-auto"/>
<a href="#contato" aria-label="Começar um projeto" className="absolute" style={{left:"54%",top:"67.5%",width:"15%",height:"6%"}}/>
<a href="#portfolio" aria-label="Ver portfólio" className="absolute" style={{left:"70%",top:"67.5%",width:"12%",height:"6%"}}/>
</div>
</section>);
export default Hero;
