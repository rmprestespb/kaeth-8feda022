import {useEffect,useRef,useState} from "react";
import carleane from "@/assets/cliente-carleane.webp";import celso from "@/assets/cliente-celso.webp";import galpao from "@/assets/cliente-galpao64.webp";import obpo from "@/assets/cliente-obpo.webp";import redebpo from "@/assets/cliente-redebpo.webp";import magnifica from "@/assets/cliente-magnifica.webp";
const imgs=[carleane,celso,galpao,obpo,redebpo,magnifica];
const Portfolio=()=>{const [i,setI]=useState(0);const x=useRef<number|null>(null);
useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%imgs.length),3500);return()=>clearInterval(t)},[]);
return(<section id="portfolio" className="relative py-20 px-5 overflow-hidden"><h2 className="text-3xl sm:text-4xl font-black text-white text-center">Projetos <span style={{color:"#F59E0B"}}>reais</span></h2>
<div className="relative h-[430px] sm:h-[540px] mt-8" style={{perspective:"1200px",touchAction:"pan-y"}} onPointerDown={e=>x.current=e.clientX} onPointerUp={e=>{if(x.current===null)return;const dx=e.clientX-x.current;if(Math.abs(dx)>40)setI(v=>(v+(dx<0?1:-1)+imgs.length)%imgs.length);x.current=null}}>
{imgs.map((src,k)=>{let d=(k-i+imgs.length)%imgs.length;if(d>2)d-=imgs.length;return(<img key={k} src={src} alt="Projeto de cliente Kaeth" draggable={false} className="absolute left-1/2 top-1/2 w-[86vw] max-w-[760px] aspect-[16/10] object-contain rounded-3xl border cursor-grab select-none" style={{background:"#111827",borderColor:"#F59E0B",transform:`translate(-50%,-50%) translateX(${d*46}%) rotateY(${-d*38}deg) scale(${d?0.78:1})`,zIndex:10-Math.abs(d),opacity:Math.abs(d)>1?0.35:1,transition:"all .7s"}}/>)})}
</div><p className="text-center font-bold" style={{color:"#F59E0B"}}>◀ puxa pro lado, vira como folha ▶</p></section>)};
export default Portfolio;
