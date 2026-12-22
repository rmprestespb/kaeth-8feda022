import heroKaeth from "@/assets/hero-kaeth-tela-inteira.png";
const Hero=()=>(
<section id="inicio" className="relative w-full overflow-hidden" style={{background:"#111827"}}>
<div className="relative w-full" style={{aspectRatio:"1344 / 756",minHeight:"520px"}}>
<img src={heroKaeth} alt="Agência Kaeth — Sua marca com presença de verdade" className="absolute inset-0 w-full h-full object-cover object-center"/>
<a href="#contato" aria-label="Começar um projeto" className="absolute" style={{left:"52.5%",top:"67%",width:"15%",height:"7%"}}/>
<a href="#portfolio" aria-label="Ver portfólio" className="absolute" style={{left:"68.5%",top:"67%",width:"12%",height:"7%"}}/>
</div>
</section>);
export default Hero;
