import { useState } from "react";

const RAMOS = ["Loja", "Serviços", "Restaurante", "Clínica", "Outro"];
const PRECISA = [
  { nome: "Site", detalhe: "R$ 99,90/mês" },
  { nome: "Logo", detalhe: "identidade visual" },
  { nome: "Site + Logo", detalhe: "pacote completo" },
];

const OrcamentoRapido = () => {
  const [ramo, setRamo] = useState("");
  const [precisa, setPrecisa] = useState("");
  const pronto = ramo && precisa;
  const msg = encodeURIComponent(
    `Olá! Fiz o orçamento rápido no site. Meu ramo: ${ramo}. Preciso de: ${precisa}. Pode me passar os próximos passos?`
  );

  const botao = (ativo: boolean) =>
    `px-5 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105 ${
      ativo
        ? "bg-[#F59E0B] text-white shadow-[0_0_24px_rgba(245,158,11,.6)]"
        : "bg-white/10 text-white border border-white/25 hover:bg-white/20"
    }`;

  return (
    <section className="relative py-16 px-5 sm:px-8">
      <div className="container mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-10 text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Orçamento em 30 segundos
        </h2>
        <p className="text-white/70 mt-2 text-sm sm:text-base">
          Toque em duas opções. Sem cadastro, sem enrolação.
        </p>

        <p className="text-white/80 font-semibold mt-8 mb-3">1. Qual o seu ramo?</p>
        <div className="flex flex-wrap justify-center gap-2">
          {RAMOS.map((r) => (
            <button key={r} onClick={() => setRamo(r)} className={botao(ramo === r)}>
              {r}
            </button>
          ))}
        </div>

        <p className="text-white/80 font-semibold mt-8 mb-3">2. O que você precisa?</p>
        <div className="flex flex-wrap justify-center gap-2">
          {PRECISA.map((p) => (
            <button
              key={p.nome}
              onClick={() => setPrecisa(p.nome)}
              className={botao(precisa === p.nome)}
            >
              {p.nome} <span className="opacity-75 font-normal">· {p.detalhe}</span>
            </button>
          ))}
        </div>

        {pronto ? (
          <a
            href={`https://wa.me/5546999350070?text=${msg}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-9 px-8 py-4 rounded-full bg-[#25D366] text-[#052e16] font-black text-base hover:scale-105 transition-transform shadow-[0_0_30px_rgba(37,211,102,.45)]"
          >
            Receber meu orçamento no WhatsApp
          </a>
        ) : (
          <p className="mt-9 text-white/50 text-sm">
            Escolha o ramo e o que precisa para liberar o botão.
          </p>
        )}
      </div>
    </section>
  );
};

export default OrcamentoRapido;
