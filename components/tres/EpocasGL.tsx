"use client";
import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { enquadra, EPOCAS, foto, zoomDa } from "@/lib/epocas";

const frag = /* glsl */ `
precision highp float;
uniform sampler2D a, b; uniform vec4 ra, rb; uniform vec2 res, mouse; uniform float m, tempo;
varying vec2 v;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., k=.5; for(int i=0;i<5;i++){ s+=k*n(p); p=p*2.03+7.1; k*=.5; } return s; }
vec3 cor(sampler2D t, vec4 r, vec2 px, float prof){
  vec2 uv = (px - r.xy) / r.zw; uv.y = 1. - uv.y;
  uv += mouse * prof * (.35 + .65 * (1. - uv.y));
  return texture2D(t, clamp(uv, .002, .998)).rgb;
}
void main(){
  vec2 px = vec2(v.x, 1. - v.y) * res;
  vec2 q = vec2(v.x * res.x / res.y, v.y);
  float campo = fbm(q * 2.6 + tempo * .02) * .72 + distance(v, vec2(.42,.62)) * .42;
  float borda = fbm(q * 14.) * .07;
  float lim = m * 1.25 - .12;
  float tinta = smoothstep(lim - .035, lim + .035, campo + borda);
  vec2 sopro = vec2(fbm(q*5.+3.)-.5, fbm(q*5.+9.)-.5) * 90. * sin(m * 3.1416);
  vec3 A = cor(a, ra, px + sopro * (1. - tinta), .006), B = cor(b, rb, px - sopro * tinta, .006);
  vec3 c = mix(B, A, tinta);
  float anel = (1. - smoothstep(.0, .11, abs(campo + borda - lim - .035))) * step(.001, m) * step(m, .999);
  vec3 vinho = mix(vec3(.16,.0,.02), vec3(.86,.06,.16), fbm(q * 9.));
  c = mix(c, vinho, smoothstep(.0, .65, anel));
  float l = dot(c, vec3(.3,.59,.11));
  c = mix(vec3(l), c, .88); c = mix(c, c * c * (3. - 2. * c), .35);
  c *= 1. - .5 * smoothstep(.35, 1.05, distance(v, vec2(.5,.56)));
  c += (h(px + fract(tempo) * 61.) - .5) * .055;
  gl_FragColor = vec4(c, 1.);
}`;

/** Fotos das épocas num único plano: cada uma se dissolve em tinta vermelha e revela a seguinte. */
export default function EpocasGL({ progresso, aoPronto }: { progresso: RefObject<number>; aoPronto: () => void }) {
  const caixa = useRef<HTMLDivElement>(null);
  const pronto = useRef(aoPronto);

  useEffect(() => {
    const el = caixa.current!;
    let r: THREE.WebGLRenderer;
    try {
      r = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    } catch {
      return; // sem WebGL ficam as fotos em HTML
    }
    r.outputColorSpace = THREE.LinearSRGBColorSpace;
    r.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    el.appendChild(r.domElement);
    const cena = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const u = { a: { value: null as THREE.Texture | null }, b: { value: null as THREE.Texture | null }, ra: { value: new THREE.Vector4() }, rb: { value: new THREE.Vector4() }, res: { value: new THREE.Vector2(1, 1) }, mouse: { value: new THREE.Vector2() }, m: { value: 0 }, tempo: { value: 0 } };
    const mat = new THREE.ShaderMaterial({ uniforms: u, fragmentShader: frag, vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }", depthTest: false });
    const geo = new THREE.PlaneGeometry(2, 2);
    cena.add(new THREE.Mesh(geo, mat));

    const tex: THREE.Texture[] = [];
    const loader = new THREE.TextureLoader();
    let vivo = true, visivel = true, raf = 0;
    const alvo = new THREE.Vector2();
    const tam = () => { r.setSize(el.clientWidth, el.clientHeight); u.res.value.set(el.clientWidth, el.clientHeight); };
    const ro = new ResizeObserver(tam);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; });
    io.observe(el);
    const rato = (e: PointerEvent) => alvo.set(e.clientX / innerWidth - 0.5, 0.5 - e.clientY / innerHeight);
    addEventListener("pointermove", rato, { passive: true });

    const quadro = (ms: number) => {
      raf = requestAnimationFrame(quadro);
      if (!visivel || !tex[0]) return;
      const t = Math.min(4.999, progresso.current * 5), i = Math.floor(t), f = t - i, j = Math.min(4, i + 1);
      const W = el.clientWidth, H = el.clientHeight, movel = W < 1024;
      const ret = (k: number, z: number, v: THREE.Vector4) => { const e = EPOCAS[k], q = enquadra(W, H, e.prop, movel ? e.focoMovel : e.foco, z, e.desce); v.set(q.x, q.y, q.w, q.h); };
      ret(i, zoomDa(f), u.ra.value);
      ret(j, 1, u.rb.value);
      u.a.value = tex[i] ?? tex[0];
      u.b.value = tex[j] ?? u.a.value;
      u.m.value = i === 4 ? 0 : THREE.MathUtils.smoothstep(f, 0.7, 1);
      u.mouse.value.lerp(alvo, 0.05);
      u.tempo.value = ms / 1000;
      r.render(cena, cam);
    };
    EPOCAS.forEach((e, k) => loader.load(foto(e.ano), (t) => {
      if (!vivo) return t.dispose();
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
      tex[k] = t;
      r.initTexture(t);
      if (tex.filter(Boolean).length === EPOCAS.length) { raf = requestAnimationFrame(quadro); setTimeout(() => vivo && pronto.current(), 80); }
    }));
    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      removeEventListener("pointermove", rato);
      tex.forEach((t) => t?.dispose());
      geo.dispose(); mat.dispose(); r.dispose();
      r.domElement.remove();
    };
  }, [progresso]);

  return <div ref={caixa} className="absolute inset-0" />;
}
