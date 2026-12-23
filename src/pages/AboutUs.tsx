import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import tela1 from "@/assets/quem-somos-1.png";
import tela2 from "@/assets/quem-somos-2.png";
const AboutUs=()=>(
<main className="h-[100svh] overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth" style={{background:"#0B1220"}}>
<Navbar/>
<section className="snap-start h-[100svh] w-full"><img src={tela1} alt="Quem Somos — Robson Prestes, fundador da Kaeth" className="w-full h-full object-cover object-top"/></section>
<section className="snap-start h-[100svh] w-full"><img src={tela2} alt="Transformando dados em arte e design em resultados" className="w-full h-full object-cover object-top"/></section>
<section className="snap-start"><Footer/></section>
</main>);
export default AboutUs;
