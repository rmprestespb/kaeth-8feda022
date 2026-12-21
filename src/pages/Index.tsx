import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import OrcamentoRapido from "@/components/OrcamentoRapido";
import AntesDepois from "@/components/AntesDepois";
import Portfolio from "@/components/Portfolio";
import WhyUs from "@/components/WhyUs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <OrcamentoRapido />
      <AntesDepois />
      <Services />
      <Portfolio />
      <WhyUs />
      <ContactForm />
      <Footer />
    </main>
  );
};

export default Index;
