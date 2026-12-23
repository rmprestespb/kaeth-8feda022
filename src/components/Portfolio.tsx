import carleane from "@/assets/cliente-carleane.webp";
import celso from "@/assets/cliente-celso.webp";
import galpao from "@/assets/cliente-galpao64.webp";
import obpo from "@/assets/cliente-obpo.webp";
import redebpo from "@/assets/cliente-redebpo.webp";
const Portfolio=()=>(<section id="portfolio" className="relative py-20 px-5 sm:px-8"><div className="container mx-auto max-w-6xl">
<h2 className="text-3xl sm:text-4xl font-black text-white text-center">Projetos <span style={{color:"#F59E0B"}}>reais</span></h2>
<div className="grid md:grid-cols-3 gap-6 mt-10">
{[carleane,celso,galpao,obpo,redebpo].map((src,i)=>(<div key={i} className="rounded-3xl overflow-hidden border hover:scale-[1.02] transition" style={{borderColor:"rgba(245,158,11,.45)"}}><img src={src} alt="Projeto de cliente Kaeth" className="w-full h-[420px] object-cover"/></div>))}
</div></div></section>);
export default Portfolio;
