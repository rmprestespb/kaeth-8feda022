import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import robsonImage from "@/assets/robson-oficial.jpeg";
import { Target, Eye, Heart } from "lucide-react";

const glass={background:"linear-gradient(135deg,rgba(245,158,11,.14),rgba(17,24,39,.72) 38%,rgba(14,165,233,.16))",border:"1px solid rgba(245,158,11,.38)",boxShadow:"0 0 0 1px rgba(14,165,233,.12),0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08)",backdropFilter:"blur(14px)"} as React.CSSProperties;
const AboutUs = () => {
  return (
    <main className="h-[100svh] overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth" style={{background:"radial-gradient(70% 50% at 88% 8%,rgba(14,165,233,.22),transparent 55%),radial-gradient(55% 45% at 6% 38%,rgba(245,158,11,.18),transparent 55%),linear-gradient(rgba(148,163,184,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.07) 1px,transparent 1px),#0B1220"}}>
      <Navbar />
      
      {/* Hero Section */}
      <section className="snap-start min-h-[100svh] flex flex-col justify-center pt-24 pb-4 px-6"><div className="flex justify-center mb-5"><span className="px-4 py-1.5 rounded-full text-[11px] tracking-[0.28em] uppercase border" style={{borderColor:"rgba(245,158,11,.55)",color:"#FBBF24",background:"rgba(17,24,39,.6)"}}>Quem Somos</span></div>
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span style={{color:"#F59E0B"}}>Quem Somos</span>
          </h1>
          <p className="text-muted-foreground text-center text-lg max-w-2xl mx-auto">
            Conheça a história por trás da Kaeth e nossa paixão por transformar marcas.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="snap-start px-6 relative -mt-[38svh]"><div className="hidden lg:block absolute left-[8%] top-24 w-56 h-36 rounded-2xl border border-sky-300/20"/><div className="hidden lg:block absolute right-[6%] top-16 w-64 h-44 rounded-2xl border border-sky-300/20"/><div className="hidden lg:block absolute right-[10%] bottom-10 w-72 h-40 rounded-2xl border border-sky-300/15"/>
        <div className="max-w-6xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-0 items-stretch rounded-3xl p-4 md:p-6" style={glass}>
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/3.4] rounded-2xl overflow-hidden gradient-border">
                <img 
                  src={robsonImage} 
                  alt="Robson Prestes - Fundador da Kaeth" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg text-[11px] tracking-widest uppercase bg-black/55 border border-white/15 text-white/90">Robson Prestes • Fundador & Diretor</div>
            </div>

            {/* Text */}
            <div className="space-y-5 p-4 md:p-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                <span style={{color:"#F59E0B"}}>Robson Prestes</span>
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed">
                Meu nome é Robson Prestes e minha trajetória sempre foi pautada pela gestão de projetos e pela liderança de equipes. Após anos à frente de operações complexas e coordenação estratégica, percebi que era o momento de aplicar essa expertise em um projeto próprio, onde a qualidade e a entrega técnica caminhassem lado a lado com a visão de negócio.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed">
                <span className="text-foreground font-semibold">Assim nasceu a Kaeth.</span>
              </p>
              <p className="text-muted-foreground text-base leading-relaxed">
                Fundei a agência não apenas para criar designs, mas para oferecer uma consultoria criativa que entende as dores do empreendedor. Minha experiência como líder me ensinou que um projeto só é bem-sucedido quando une organização, cumprimento de prazos e um resultado visual que realmente converte em lucro para o cliente.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed">
                Na Kaeth, com um time de especialistas, tiramos sua empresa do comum para posicioná-la como referência no digital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofia e Propósito */}
      <section className="snap-start min-h-[100svh] flex items-center py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Transformando Dados em Arte<br/><span style={{color:"#F59E0B"}}>e Design em </span><span style={{color:"#0EA5E9"}}>Resultados</span>
          </h2>
          
          <p className="text-muted-foreground text-lg text-center max-w-3xl mx-auto mb-12">
            Na KAETH, acreditamos que a presença digital de uma empresa deve ser tão inteligente quanto bonita. Somos uma agência híbrida que nasceu da necessidade de unir dois mundos que raramente caminham juntos: a criatividade visual de alto impacto e a precisão da inteligência de dados.
          </p>

          {/* Nossa Filosofia */}
          <div className="p-8 md:p-12 rounded-3xl mb-12" style={glass}>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              <span style={{color:"#F59E0B"}}>Nossa Filosofia</span>
            </h3>
            <p className="text-muted-foreground text-base leading-relaxed text-center max-w-4xl mx-auto mb-4">
              Não entregamos apenas um logotipo ou um site; entregamos a identidade que sua empresa precisa para se destacar e a infraestrutura digital para converter visitantes em clientes.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed text-center max-w-4xl mx-auto">
              Com nossa expertise em Power BI, fechamos o ciclo do crescimento, permitindo que você visualize seus resultados com clareza e tome decisões baseadas em fatos, não em palpites.
            </p>
          </div>
          
          {/* O que nos move */}
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            <span style={{color:"#F59E0B"}}>O que nos </span><span style={{color:"#0EA5E9"}}>move</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Design com Propósito */}
            <div className="p-8 rounded-3xl text-center space-y-4 hover:scale-[1.03] transition-transform duration-300" style={glass}>
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center border" style={{borderColor:"rgba(245,158,11,.6)",color:"#F59E0B",background:"rgba(245,158,11,.08)"}}>
                <Target className="w-8 h-8 " />
              </div>
              <h4 className="text-xl font-bold">Design com Propósito</h4>
              <p className="text-muted-foreground leading-relaxed">
                Criamos marcas e interfaces que comunicam autoridade e profissionalismo instantâneo.
              </p>
            </div>

            {/* Tecnologia de Conversão */}
            <div className="p-8 rounded-3xl text-center space-y-4 hover:scale-[1.03] transition-transform duration-300" style={glass}>
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center border" style={{borderColor:"rgba(245,158,11,.6)",color:"#F59E0B",background:"rgba(245,158,11,.08)"}}>
                <Eye className="w-8 h-8 " />
              </div>
              <h4 className="text-xl font-bold">Tecnologia de Conversão</h4>
              <p className="text-muted-foreground leading-relaxed">
                Nossos sites são projetados para serem rápidos, responsivos e focados na jornada do usuário.
              </p>
            </div>

            {/* Cultura de Dados */}
            <div className="p-8 rounded-3xl text-center space-y-4 hover:scale-[1.03] transition-transform duration-300" style={glass}>
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center border" style={{borderColor:"rgba(245,158,11,.6)",color:"#F59E0B",background:"rgba(245,158,11,.08)"}}>
                <Heart className="w-8 h-8 " />
              </div>
              <h4 className="text-xl font-bold">Cultura de Dados</h4>
              <p className="text-muted-foreground leading-relaxed">
                Transformamos o caos de informações do seu negócio em dashboards estratégicos que mostram o caminho para o próximo nível.
              </p>
            </div>
          </div>

          {/* Frase de fechamento */}
          <div className="text-center">
            <p className="text-xl md:text-2xl font-semibold italic">
              Na KAETH, nós não apenas criamos o que o mundo vê;{" "}
              <span style={{color:"#F59E0B"}}>nós organizamos o que o seu negócio sente.</span>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AboutUs;
