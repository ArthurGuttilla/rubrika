"use client";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import * as THREE from "three";
import { Balao, Carteira, Cartas, Claquete, Documento, Envelope, Fone, Gota, Lacre3D, Livros, Mapa, Placa, Vinil } from "./Objetos";

/** Compila os materiais em segundo plano antes do primeiro quadro, para a rolagem não travar. */
function Prepara({ pronto }: { pronto: () => void }) {
  const { gl, scene, camera, invalidate } = useThree();
  useEffect(() => {
    let vivo = true;
    void gl.compileAsync(scene, camera).finally(() => { if (vivo) { pronto(); invalidate(); } });
    return () => { vivo = false; };
  }, [gl, scene, camera, invalidate, pronto]);
  return null;
}

/** Canvas que só trabalha quando está perto da tela. */
function Palco({ children, claro, sombra = -1.75, z = 7 }: { children: ReactNode; claro?: boolean; sombra?: number; z?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(false);
  const [montado, setMontado] = useState(false);
  const [compilado, setCompilado] = useState(false);
  const aoCompilar = useCallback(() => setCompilado(true), []);
  const [calmo, setCalmo] = useState(false);
  useEffect(() => {
    setCalmo(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setAtivo(e.isIntersecting), { rootMargin: "15%" });
    const perto = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setMontado(true); perto.disconnect(); } }, { rootMargin: "120%" });
    io.observe(ref.current!);
    perto.observe(ref.current!);
    return () => { io.disconnect(); perto.disconnect(); };
  }, []);
  return (
    <div ref={ref} className="size-full" aria-hidden>
      {montado && <Canvas shadows="percentage" dpr={[1, 1.75]} frameloop={calmo ? "demand" : ativo && compilado ? "always" : "never"} camera={{ position: [0, 0.4, z], fov: 34 }} gl={{ alpha: true, antialias: true }} eventSource={typeof document === "undefined" ? undefined : document.body} eventPrefix="client" style={{ pointerEvents: "none" }}>
        <ambientLight intensity={claro ? 1.1 : 0.25} />
        <directionalLight position={[4, 6, 5]} intensity={claro ? 2.5 : 2.6} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
        <directionalLight position={[-6, 2, -3]} intensity={claro ? 0.8 : 4} color={claro ? "#ffd9c2" : "#ff2f50"} />
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.4} position={[0, 5, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 4, 1]} />
          <Lightformer intensity={1.6} position={[5, 1, 3]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 3, 1]} color="#ffe6d0" />
          <Lightformer intensity={claro ? 1 : 2.4} position={[-5, 0, 1]} rotation={[0, Math.PI / 2, 0]} scale={[5, 4, 1]} color={claro ? "#fff" : "#ff4a63"} />
        </Environment>
        {children}
        <Prepara pronto={aoCompilar} />
        <ContactShadows position={[0, sombra, 0]} opacity={claro ? 0.35 : 0.7} blur={2.6} scale={11} far={4} color={claro ? "#6e1423" : "#000"} />
      </Canvas>}
    </div>
  );
}

/** Mostra um objeto por vez: o que sai encolhe girando, o que entra cresce. Também reage ao cursor. */
function Troca({ itens, ativo }: { itens: ComponentType[]; ativo: number }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock, pointer }, dt) => {
    const d = Math.min(dt, 0.05);
    refs.current.forEach((g, i) => {
      if (!g) return;
      const s = THREE.MathUtils.damp(g.scale.x, i === ativo ? 1 : 0.0001, i === ativo ? 5 : 9, d);
      g.scale.setScalar(s);
      g.visible = s > 0.01;
      const giro = -0.35 + pointer.x * 0.55 + (1 - s) * (i < ativo ? -3 : 3) + Math.sin(clock.elapsedTime * 0.5) * 0.14;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, giro, 6, d);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.16 - pointer.y * 0.25, 5, d);
      g.position.y = Math.sin(clock.elapsedTime * 1.1) * 0.08 + (1 - s) * (i < ativo ? 1.6 : -1.6);
    });
  });
  return <>{itens.map((O, i) => <group key={i} ref={(g) => { refs.current[i] = g; }} scale={i === ativo ? 1 : 0.0001}><O /></group>)}</>;
}

const TROCAS = [Envelope, Mapa, Livros, Vinil, Carteira];
const FORMAS = [Documento, Balao, Cartas, Placa, Fone, Claquete];

export function ObjetosDoMundo({ ativo }: { ativo: number }) { return <Palco claro z={8.4}><Troca itens={TROCAS} ativo={ativo} /></Palco>; }
export function ObjetosDeFormato({ ativo }: { ativo: number }) { return <Palco z={9.4} sombra={-2}><Troca itens={FORMAS} ativo={ativo} /></Palco>; }

function Girando({ children }: { children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!g.current) return;
    g.current.rotation.y += (pointer.x * 0.9 + Math.sin(clock.elapsedTime * 0.6) * 0.25 - g.current.rotation.y) * 0.06;
    g.current.rotation.x += (-pointer.y * 0.6 - 0.1 - g.current.rotation.x) * 0.06;
  });
  return <group ref={g}>{children}</group>;
}
export function CenaLacre() { return <Palco claro z={7} sombra={-1.85}><Girando><Lacre3D /></Girando></Palco>; }
export function CenaTinteiros({ pulo }: { pulo?: boolean }) {
  return (
    <Palco claro z={6.4} sombra={-0.98}>
      <group position={[-1.95, -0.12, -0.3]} scale={0.85}><Gota cor="#2c55a8" fase={1.2} pulo={pulo} /></group>
      <group position={[0, 0, 0.3]}><Gota cor="#b0142e" pulo={pulo} /></group>
      <group position={[1.85, -0.26, 0]} scale={0.72}><Gota cor="#d19a3a" fase={2.6} pulo={pulo} /></group>
    </Palco>
  );
}
