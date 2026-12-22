import { useState } from "react";
import mascote from "@/assets/mascote-atendente.png";

type Msg = { de: "eu" | "mascote"; texto: string };

const PERGUNTAS: { pergunta: string; resposta: string }[] = [
  {
    pergunta: "Quanto custa um site?",
    resposta:
      "Site por assinatura: R$ 99,90/mês, com hospedagem, domínio, WhatsApp integrado e alterações mensais.",
  },
  {
    pergunta: "Vocês fazem logo?",
    resposta: "Fazemos logo e identidade visual completa. O valor depende do projeto.",
  },
  {
    pergunta: "Como começo?",
    resposta:
      "Toque em Falar no WhatsApp aqui embaixo, ou faça o orçamento em 30 segundos nesta página.",
  },
  {
    pergunta: "Onde vocês ficam?",
    resposta: "Atendemos online para todo o Brasil. A Kaeth é de Pato Branco, PR.",
  },
];

const MascoteGuia = () => {
  const [aberto, setAberto] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { de: "mascote", texto: "Oi! Sou o mascote da Kaeth. Toque numa pergunta 👇" },
  ]);

  const perguntar = (p: (typeof PERGUNTAS)[number]) =>
    setMsgs([...msgs, { de: "eu", texto: p.pergunta }, { de: "mascote", texto: p.resposta }]);

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2" style={aberto ? undefined : { animation: "mascote-flutua 14s ease-in-out infinite" }}>
      {aberto && (
        <div className="w-[430px] max-w-[94vw] rounded-3xl bg-[#0a1a6e] border border-white/20 shadow-2xl overflow-hidden">
          <div className="bg-[#0153DD] text-white font-black px-4 py-3 text-sm">
            Mascote Kaeth
          </div>
          <div className="h-[420px] max-h-[55vh] overflow-y-auto p-3 space-y-2">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${
                  m.de === "eu" ? "ml-auto bg-[#0153DD] text-white" : "bg-white/10 text-white"
                }`}
              >
                {m.texto}
              </div>
            ))}
          </div>
          <div className="p-3 flex flex-wrap gap-2">
            {PERGUNTAS.map((p) => (
              <button
                key={p.pergunta}
                onClick={() => perguntar(p)}
                className="bg-white/10 border border-white/25 text-white text-xs font-semibold px-3 py-2 rounded-full hover:bg-[#0153DD] transition-colors"
              >
                {p.pergunta}
              </button>
            ))}
          </div>
          <a
            href="https://wa.me/5546999350070"
            target="_blank"
            rel="noreferrer"
            className="block text-center bg-[#25D366] text-[#052e16] font-black py-3 text-sm"
          >
            Falar no WhatsApp
          </a>
        </div>
      )}
      {!aberto && (
        <div className="bg-white text-[#050F57] text-xs font-bold px-3 py-2 rounded-2xl shadow-lg">
          Precisa de site? Toca em mim!
        </div>
      )}
      <style>{`@keyframes mascote-flutua{0%{transform:translate(0,0)}25%{transform:translate(-38vw,-12vh)}50%{transform:translate(-62vw,0)}75%{transform:translate(-30vw,-18vh)}100%{transform:translate(0,0)}}`}</style>
      <button
        onClick={() => setAberto(!aberto)}
        aria-label="Abrir mascote guia"
        className="w-24 h-24 rounded-full bg-[#0153DD] border-2 border-white/40 shadow-[0_0_24px_rgba(1,83,221,.7)] overflow-hidden hover:scale-105 transition-transform"
      >
        <img src={mascote} alt="Mascote Kaeth" className="w-full h-full object-cover object-top" />
      </button>
    </div>
  );
};

export default MascoteGuia;
