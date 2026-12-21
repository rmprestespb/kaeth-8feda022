import { useState } from "react";
import mascote from "@/assets/mascote-natal.png";

type Msg = { de: "eu" | "mascote"; texto: string };

const MascoteGuia = () => {
  const [aberto, setAberto] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { de: "mascote", texto: "Oi! Sou o mascote da Kaeth. Quer um site ou uma logo?" },
  ]);
  const [texto, setTexto] = useState("");
  const [pensando, setPensando] = useState(false);

  const enviar = async () => {
    const t = texto.trim();
    if (!t || pensando) return;
    const novas = [...msgs, { de: "eu" as const, texto: t }];
    setMsgs(novas);
    setTexto("");
    setPensando(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ mensagens: novas }),
      });
      const d = await r.json();
      setMsgs([...novas, { de: "mascote", texto: d.resposta || "Chama no WhatsApp!" }]);
    } catch {
      setMsgs([
        ...novas,
        { de: "mascote", texto: "Não consegui responder. Chama no WhatsApp (46) 99935-0070." },
      ]);
    }
    setPensando(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2">
      {aberto && (
        <div className="w-[320px] max-w-[90vw] rounded-3xl bg-[#0a1a6e] border border-white/20 shadow-2xl overflow-hidden">
          <div className="bg-[#0153DD] text-white font-black px-4 py-3 text-sm">
            Mascote Kaeth
          </div>
          <div className="h-64 overflow-y-auto p-3 space-y-2">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${
                  m.de === "eu"
                    ? "ml-auto bg-[#0153DD] text-white"
                    : "bg-white/10 text-white"
                }`}
              >
                {m.texto}
              </div>
            ))}
            {pensando && <div className="text-white/60 text-sm px-1">pensando…</div>}
          </div>
          <div className="p-3 flex gap-2">
            <input
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && enviar()}
              placeholder="Pergunte aqui…"
              className="flex-1 rounded-full px-4 py-2 text-sm text-black outline-none"
            />
            <button
              onClick={enviar}
              className="bg-[#0153DD] text-white font-bold px-4 rounded-full text-sm"
            >
              Enviar
            </button>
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
      <button
        onClick={() => setAberto(!aberto)}
        aria-label="Abrir mascote guia"
        className="w-16 h-16 rounded-full bg-[#0153DD] border-2 border-white/40 shadow-[0_0_24px_rgba(1,83,221,.7)] overflow-hidden hover:scale-105 transition-transform"
      >
        <img src={mascote} alt="Mascote Kaeth" className="w-full h-full object-cover object-top" />
      </button>
    </div>
  );
};

export default MascoteGuia;
