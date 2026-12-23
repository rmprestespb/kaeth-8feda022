import { useRef, useState } from "react";
import antes from "@/assets/site-antes.webp";
import depois from "@/assets/hero-kaeth-hd.webp";
const AntesDepois=()=>{
 const [pos,setPos]=useState(50);const box=useRef<HTMLDivElement>(null);
 const mover=(x:number)=>{const r=box.current?.getBoundingClientRect();if(r)setPos(Math.min(96,Math.max(4,((x-r.left)/r.width)*100)))};
 return(<section className="relative py-16 px-5 sm:px-8"><div className="container mx-auto max-w-5xl text-center">
 <h2 className="text-3xl sm:text-4xl font-black text-white">Arraste e veja a <span style={{color:"#F59E0B"}}>diferença</span></h2>
 <p className="text-white/70 mt-2">Site parado de um lado. Site Kaeth do outro. 👉 Arraste a barrinha</p>
 <div ref={box} className="relative mt-8 aspect-[16/10] rounded-3xl overflow-hidden select-none touch-none cursor-ew-resize border" style={{borderColor:"rgba(245,158,11,.45)",boxShadow:"0 24px 70px rgba(0,0,0,.55)"}} onPointerDown={e=>mover(e.clientX)} onPointerMove={e=>e.buttons===1&&mover(e.clientX)}>
 <img src={depois} alt="Depois: site Kaeth moderno" className="absolute inset-0 w-full h-full object-cover" draggable={false}/>
 <span className="absolute top-4 right-4 text-xs font-black px-3 py-1 rounded-full" style={{background:"#F59E0B",color:"#111827"}}>DEPOIS ✨</span>
 <div className="absolute inset-0" style={{clipPath:`inset(0 ${100-pos}% 0 0)`}}>
 <img src={antes} alt="Antes: site antigo e parado" className="absolute inset-0 w-full h-full object-cover" draggable={false}/>
 <span className="absolute top-4 left-4 bg-[#8a8578] text-white text-xs font-black px-3 py-1 rounded-full">ANTES 😴</span></div>
 <div className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_18px_rgba(255,255,255,.9)]" style={{left:`${pos}%`}}>
 <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full font-black flex items-center justify-center shadow-lg" style={{background:"#F59E0B",color:"#111827"}}>⇄</span></div>
 </div></div></section>)};
export default AntesDepois;
