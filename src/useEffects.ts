import { useEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function useEffects() {
  useEffect(() => {
    const abort = new AbortController();
    const { signal } = abort;
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let frame = 0, lenisFrame = 0;
    let renderer: THREE.WebGLRenderer | undefined;
    let lenis: Lenis | undefined;

    // Three.js: galaxy aur wireframe shapes
    try {
const c=document.getElementById("three") as HTMLCanvasElement,r=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true}),s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);
cam.position.z=6;r.setPixelRatio(Math.min(devicePixelRatio,1.5));
const wire=(geo:THREE.BufferGeometry,x:number,y:number,o:number)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0xff6b00,wireframe:true,transparent:true,opacity:o}));m.position.set(x,y,0);s.add(m);return m};
const shapes=[wire(new THREE.TorusKnotGeometry(1,.3,110,14),2.6,.6,.35),wire(new THREE.IcosahedronGeometry(1.1,1),-3,-5,.3),wire(new THREE.TorusGeometry(1.1,.35,12,40),3,-10,.3),wire(new THREE.OctahedronGeometry(1.2,1),-2.6,-15,.3)];
const stars=(n:number,color:number,size:number)=>{const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(new Float32Array(n*3).map(()=>(Math.random()-.5)*16),3));const p=new THREE.Points(g,new THREE.PointsMaterial({color,size}));s.add(p);return p};
const clouds=[stars(900,0xffffff,.02),stars(350,0xff6b00,.035)];
let mx=0,my=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{signal});
const size=()=>{r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};
const draw=(t:number)=>{const k=scrollY/Math.max(1,document.body.scrollHeight-innerHeight);
shapes.forEach((m,i)=>{m.rotation.set(t/4000+i+my,t/3000+mx,0);m.position.x=[2.6,-3,3,-2.6][i]*Math.min(1,cam.aspect);m.position.y=[.6,-5,-10,-15][i]+k*15});
clouds.forEach((p,i)=>{p.rotation.z=t/(i?30000:45000);p.rotation.y=mx*.2;p.position.y=k*(i+1)});
r.render(s,cam);if(!still)frame=requestAnimationFrame(draw)};
addEventListener("resize",()=>{size();if(still)draw(0)},{signal});size();draw(0);
renderer = r;
    } catch (e) { console.warn("WebGL not available", e); }

    // Comet cursor, magnetic buttons, tilt cards
    if (matchMedia("(pointer:fine)").matches && !still) {
      const dot = document.querySelector<HTMLElement>(".dot")!;
      addEventListener("pointermove", (e) => {
        dot.style.opacity = "1";
        dot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
        const tail = document.createElement("i");
        tail.className = "tail";
        tail.style.left = `${e.clientX}px`;
        tail.style.top = `${e.clientY}px`;
        tail.onanimationend = () => tail.remove();
        document.body.append(tail);
      }, { signal });
      document.querySelectorAll<HTMLElement>(".btn,.grid .box").forEach((el) => {
        el.addEventListener("pointermove", (e) => {
          const b = el.getBoundingClientRect();
          const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
          el.style.transform = el.matches(".btn")
            ? `translate(${x * 10}px,${y * 8}px)`
            : `perspective(700px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
        }, { signal });
        el.addEventListener("pointerleave", () => (el.style.transform = ""), { signal });
      });
    }

    // Lenis smooth scroll
    if (!still) {
      lenis = new Lenis();
      const raf = (t: number) => { lenis!.raf(t); lenisFrame = requestAnimationFrame(raf); };
      lenisFrame = requestAnimationFrame(raf);
    }

    // GSAP animations
    const ctx = gsap.context(() => {
      if (still) return;
      gsap.from("header, .hero h1, .hero p, .hero .btn, .visual", { y: 50, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" });
      gsap.to(".bar", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
      gsap.utils.toArray<HTMLElement>("section").forEach((s) =>
        gsap.from(s.querySelectorAll("h2,.grid .box,.skills li,.code,.row,.cta p"), { y: 40, opacity: 0, duration: 0.7, stagger: 0.08, scrollTrigger: { trigger: s, start: "top 80%" } }));
    });

    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(lenisFrame);
      lenis?.destroy();
      renderer?.dispose();
      ctx.revert();
    };
  }, []);
}
