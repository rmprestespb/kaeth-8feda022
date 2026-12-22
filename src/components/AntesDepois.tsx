import { useRef, useState } from "react";

const AntesDepois = () => {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);

  const mover = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <section className="relative py-16 px-5 sm:px-8">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Arraste e veja a diferença
        </h2>
        <p className="text-white/70 mt-2 text-sm sm:text-base">
          Site parado de um lado. Site Kaeth do outro.
        </p>

        <div
          ref={box}
          className="relative mt-8 h-[340px] sm:h-[420px] rounded-3xl overflow-hidden select-none touch-none cursor-ew-resize border border-white/15"
          onPointerDown={(e) => mover(e.clientX)}
          onPointerMove={(e) => e.buttons === 1 && mover(e.clientX)}
        >
          {/* DEPOIS (fundo) */}
          <div className="absolute inset-0 bg-[#0B1220] flex flex-col items-center justify-center px-6">
            <span className="absolute top-4 right-4 bg-[#0153DD] text-white text-xs font-black px-3 py-1 rounded-full">
              DEPOIS
            </span>
            <p className="text-white/70 text-xs tracking-[0.3em] uppercase">Agência</p>
            <p className="text-5xl sm:text-6xl font-black text-white">
              KA<span className="text-[#3399ff]">ETH</span>
            </p>
            <p className="text-white font-bold mt-2">Sua marca com presença de verdade</p>
            <span className="mt-5 bg-[#0153DD] text-white font-bold px-6 py-3 rounded-full text-sm">
              Começar um projeto
            </span>
          </div>

          {/* ANTES (recorte) */}
          <div
            className="absolute inset-0 bg-[#e8e4da] flex flex-col items-center justify-center px-6"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <span className="absolute top-4 left-4 bg-[#8a8578] text-white text-xs font-black px-3 py-1 rounded-full">
              ANTES
            </span>
            <p className="text-[#6b675c] font-serif text-3xl sm:text-4xl">Minha Empresa</p>
            <p className="text-[#8a8578] text-sm mt-2 font-serif">
              Bem-vindo ao nosso site. Ligue para saber mais.
            </p>
            <span className="mt-5 bg-[#b9b3a4] text-[#55524a] px-5 py-2 text-sm font-serif">
              Clique aqui
            </span>
          </div>

          {/* linha + alça */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_16px_rgba(255,255,255,.8)]"
            style={{ left: `${pos}%` }}
          >
            <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#0B1220] font-black flex items-center justify-center shadow-lg">
              ⇄
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AntesDepois;
