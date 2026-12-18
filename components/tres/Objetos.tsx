"use client";
import { Outlines, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";

/** Só as cores do site: papel, pergaminho, sépia, tinta e o vermelho da rubrica. */
export const C = { vinho: "#8B1E32", viva: "#c8152f", papel: "#FBF8F3", creme: "#F2E8D8", escuro: "#E3D4BC", sepia: "#5C5048", tinta: "#1F1A17", ouro: "#B8893B", pena: "#8a7f75" };
const CONTORNO = 2.6; // em pixels da tela

/** Papel fosco com contorno de pena: os objetos parecem desenhados com a mesma tinta da página. */
export function Argila({ cor, brilho = 0, contorno = CONTORNO }: { cor: string; brilho?: number; contorno?: number }) {
  return (
    <>
      <meshStandardMaterial color={cor} roughness={brilho ? 0.55 : 0.82} metalness={0} />
      {contorno > 0 && <Outlines thickness={contorno} color={C.tinta} />}
    </>
  );
}
const Caixa = ({ t, cor, p, r, raio = 0.06, brilho }: { t: [number, number, number]; cor: string; p?: [number, number, number]; r?: [number, number, number]; raio?: number; brilho?: number }) => (
  <RoundedBox args={t} radius={Math.min(raio, Math.min(...t) * 0.49)} smoothness={4} position={p} rotation={r} castShadow receiveShadow><Argila cor={cor} brilho={brilho} /></RoundedBox>
);
const Cil = ({ a, b = a, h, cor, p, r, seg = 48 }: { a: number; b?: number; h: number; cor: string; p?: [number, number, number]; r?: [number, number, number]; seg?: number }) => (
  <mesh position={p} rotation={r} castShadow receiveShadow><cylinderGeometry args={[a, b, h, seg]} /><Argila cor={cor} /></mesh>
);

function useExtrusao(desenha: (s: THREE.Shape) => void, prof: number, bisel = 0.06) {
  return useMemo(() => {
    const s = new THREE.Shape();
    desenha(s);
    const g = new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: true, bevelSize: bisel, bevelThickness: bisel, bevelSegments: 5, curveSegments: 28 });
    g.center();
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prof, bisel]);
}

const X: [number, number, number] = [Math.PI / 2, 0, 0];

export function Envelope() {
  const aba = useExtrusao((s) => { s.moveTo(-1.36, 0.5); s.lineTo(1.36, 0.5); s.lineTo(0.1, -0.5); s.quadraticCurveTo(0, -0.56, -0.1, -0.5); s.closePath(); }, 0.04, 0.03);
  return (
    <group>
      <Caixa t={[2.9, 1.95, 0.2]} cor={C.papel} raio={0.09} />
      <mesh geometry={aba} position={[0, 0.4, 0.14]} castShadow><Argila cor={C.creme} /></mesh>
      <Cil a={0.3} h={0.14} cor={C.viva} p={[0, -0.08, 0.2]} r={X} />
    </group>
  );
}
export function Mapa() {
  return (
    <group rotation={[-0.5, 0, 0]}>
      {[-1.05, -0.35, 0.35, 1.05].map((x, i) => <Caixa key={x} t={[0.76, 1.9, 0.05]} cor={i % 2 ? C.creme : C.papel} p={[x, 0, 0]} r={[0, i % 2 ? 0.42 : -0.42, 0]} raio={0.02} />)}
      <group position={[0.35, 0.15, 0.95]} rotation={[0.5, 0, 0]}>
        <mesh castShadow position={[0, 0.35, 0]}><sphereGeometry args={[0.42, 48, 48]} /><Argila cor={C.viva} /></mesh>
        <mesh castShadow position={[0, -0.16, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.345, 0.72, 48]} /><Argila cor={C.viva} contorno={0} /></mesh>
        <mesh position={[0, 0.35, 0.3]}><sphereGeometry args={[0.19, 32, 32]} /><Argila cor={C.papel} /></mesh>
      </group>
    </group>
  );
}
export function Livros() {
  return (
    <group rotation={[0, 0, 0.05]}>
      {([[C.vinho, 0.5, 0], [C.tinta, 0.4, 0.22], [C.viva, 0.46, -0.16], [C.sepia, 0.38, 0.1]] as const).reduce<{ y: number; n: ReactNode[] }>((s, [cor, h, rot], i) => {
        const y = s.y + h / 2;
        s.n.push(
          <group key={i} position={[0, y, 0]} rotation={[0, rot, 0]}>
            <Caixa t={[2.3, 0.07, 1.6]} cor={cor} p={[0, h / 2 - 0.04, 0]} raio={0.03} /><Caixa t={[2.3, 0.07, 1.6]} cor={cor} p={[0, -h / 2 + 0.04, 0]} raio={0.03} />
            <Caixa t={[0.1, h, 1.6]} cor={cor} p={[-1.12, 0, 0]} raio={0.04} /><Caixa t={[2.1, h - 0.12, 1.46]} cor={C.papel} p={[0.02, 0, 0]} raio={0.02} brilho={0} />
          </group>);
        s.y += h + 0.01;
        return s;
      }, { y: -0.9, n: [] }).n}
    </group>
  );
}
export function Vinil() {
  return (
    <group rotation={[1.15, 0, 0.1]}>
      <mesh castShadow><cylinderGeometry args={[1.45, 1.45, 0.07, 96]} /><meshStandardMaterial color={C.tinta} roughness={0.45} /><Outlines thickness={CONTORNO} color={C.tinta} /></mesh>
      {Array.from({ length: 11 }, (_, i) => <mesh key={i} position={[0, 0.037, 0]} rotation={X}><torusGeometry args={[0.62 + i * 0.073, 0.007, 8, 96]} /><meshStandardMaterial color={C.sepia} roughness={0.6} /></mesh>)}
      <Cil a={0.5} h={0.09} cor={C.viva} /><Cil a={0.06} h={0.14} cor={C.papel} />
    </group>
  );
}
/** A carteira escolar: o único objeto que não virou outra coisa. */
export function Carteira() {
  return (
    <group position={[0, -0.15, 0]} scale={0.95}>
      <Caixa t={[2, 0.12, 1.1]} cor={C.creme} p={[0, 0.42, 0.55]} r={[0.07, 0, 0]} />
      <Caixa t={[1.3, 0.12, 1]} cor={C.vinho} p={[0, -0.3, -0.85]} /><Caixa t={[1.3, 0.62, 0.1]} cor={C.vinho} p={[0, 0.55, -1.38]} r={[-0.12, 0, 0]} />
      {[-0.85, 0.85].map((x) => <group key={x}><Cil a={0.045} h={1.75} cor={C.tinta} p={[x, -0.48, 0.95]} /><Cil a={0.045} h={1.75} cor={C.tinta} p={[x, -0.48, 0.15]} /></group>)}
      {[-0.52, 0.52].map((x) => <group key={x}><Cil a={0.045} h={1.05} cor={C.tinta} p={[x, -0.83, -0.45]} /><Cil a={0.045} h={2} cor={C.tinta} p={[x, -0.36, -1.33]} /></group>)}
      <Caixa t={[0.7, 0.07, 0.5]} cor={C.papel} p={[-0.3, 0.53, 0.5]} r={[0.07, 0.2, 0]} /><Cil a={0.035} h={0.6} cor={C.viva} p={[0.5, 0.53, 0.55]} r={[Math.PI / 2, 0, 0.5]} />
    </group>
  );
}

export function Documento() {
  const folhas = [0, 1, 2];
  return (
    <group>
      {folhas.map((i) => <Caixa key={i} t={[1.9, 2.5, 0.06]} cor={i ? C.creme : C.papel} p={[i * 0.1, -i * 0.07, -i * 0.13]} r={[0, 0, -i * 0.05]} raio={0.03} />)}
      <Caixa t={[0.95, 0.17, 0.07]} cor={C.viva} p={[-0.3, 0.88, 0.06]} />
      {[0.5, 0.25, 0, -0.25, -0.5, -0.75].map((y, i) => <Caixa key={y} t={[[1.4, 1.2, 1.4, 1.3, 1.4, 0.8][i], 0.07, 0.05]} cor={C.pena} p={[[0, -0.1, 0, -0.05, 0, -0.3][i], y, 0.05]} />)}
    </group>
  );
}
export function Balao() {
  const g = useExtrusao((s) => {
    const w = 1.05, h = 0.68, r = 0.42;
    s.moveTo(-w + r, h); s.lineTo(w - r, h); s.quadraticCurveTo(w, h, w, h - r); s.lineTo(w, -h + r); s.quadraticCurveTo(w, -h, w - r, -h);
    s.lineTo(-0.15, -h); s.lineTo(-0.72, -h - 0.48); s.lineTo(-0.62, -h); s.quadraticCurveTo(-w, -h, -w, -h + r); s.lineTo(-w, h - r); s.quadraticCurveTo(-w, h, -w + r, h);
  }, 0.3, 0.12);
  return (
    <group>
      <mesh geometry={g} position={[-0.3, 0.3, 0.15]} castShadow><Argila cor={C.papel} /></mesh>
      {[-0.45, 0, 0.45].map((x) => <mesh key={x} position={[-0.3 + x, 0.5, 0.48]}><sphereGeometry args={[0.13, 24, 24]} /><Argila cor={C.tinta} contorno={0} /></mesh>)}
      <mesh geometry={g} position={[0.75, -0.75, -0.35]} rotation={[0, Math.PI, 0]} scale={0.72} castShadow><Argila cor={C.viva} /></mesh>
    </group>
  );
}
export function Cartas() {
  return <group position={[0, -0.2, 0]}>{[C.tinta, C.escuro, C.papel, C.viva].map((c, i) => <group key={c} rotation={[0, 0, 0.42 - i * 0.28]}><group position={[0, 0.55, i * 0.13]}><Caixa t={[1.4, 2, 0.08]} cor={c} raio={0.04} />{i === 3 && <><Caixa t={[0.85, 0.14, 0.04]} cor={C.papel} p={[-0.1, 0.45, 0.06]} /><Caixa t={[0.55, 0.14, 0.04]} cor={C.papel} p={[-0.25, 0.15, 0.06]} /></>}</group></group>)}</group>;
}
export function Placa() {
  const v = useExtrusao((s) => { s.moveTo(-0.62, 0.02); s.lineTo(-0.4, 0.24); s.lineTo(-0.14, -0.04); s.lineTo(0.42, 0.56); s.lineTo(0.64, 0.34); s.lineTo(-0.14, -0.48); s.closePath(); }, 0.18, 0.07);
  return (
    <group>
      <Caixa t={[2.1, 2.1, 0.5]} cor={C.vinho} raio={0.24} /><mesh geometry={v} position={[0, 0, 0.36]} castShadow><Argila cor={C.papel} /></mesh>
      <group position={[1.15, 1.05, 0.3]}><Cil a={0.42} h={0.22} cor={C.ouro} r={X} /><mesh position={[0, 0, 0.12]}><torusGeometry args={[0.3, 0.04, 16, 48]} /><Argila cor={C.papel} /></mesh></group>
    </group>
  );
}
export function Fone() {
  return (
    <group position={[0, -0.25, 0]}>
      <mesh castShadow><torusGeometry args={[1.15, 0.13, 24, 72, Math.PI]} /><Argila cor={C.papel} /></mesh>
      {[-1, 1].map((l) => <group key={l} position={[l * 1.12, -0.3, 0]} rotation={[0, 0, l * 0.1]}><Cil a={0.56} h={0.34} cor={C.viva} r={[0, 0, Math.PI / 2]} /><mesh position={[-l * 0.2, 0, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.38, 0.17, 24, 48]} /><Argila cor={C.tinta} /></mesh><Cil a={0.32} h={0.4} cor={C.creme} r={[0, 0, Math.PI / 2]} /></group>)}
    </group>
  );
}
export function Claquete() {
  const tri = useExtrusao((s) => { s.moveTo(-0.3, 0.4); s.lineTo(0.42, 0); s.lineTo(-0.3, -0.4); s.closePath(); }, 0.14, 0.08);
  const listras = [-0.95, -0.35, 0.25, 0.85];
  return (
    <group position={[0, -0.45, 0]} scale={0.8}>
      <Caixa t={[2.5, 1.7, 0.26]} cor={C.tinta} raio={0.1} /><mesh geometry={tri} position={[0.04, 0, 0.2]} scale={0.7} castShadow><Argila cor={C.viva} /></mesh>
      {/* a tampa sai da dobradiça no canto do corpo, levemente aberta */}
      <group position={[-1.2, 0.87, 0]} rotation={[0, 0, 0.16]}><group position={[1.2, 0.17, 0]}><Caixa t={[2.5, 0.34, 0.26]} cor={C.papel} raio={0.08} />{listras.map((x) => <Caixa key={x} t={[0.26, 0.33, 0.28]} cor={C.tinta} p={[x, 0, 0]} r={[0, 0, -0.35]} raio={0.02} />)}</group></group>
    </group>
  );
}

const LETRA: [number, number, number, number][] = [[-0.5, 0, 0.13, 1.25], [-0.29, 0, 0.13, 1.25]];
export function Lacre3D() {
  const borda = useExtrusao((s) => {
    const N = 120;
    for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, k = 1.5 + 0.07 * Math.sin(a * 5 + 1) + 0.05 * Math.sin(a * 9 + 2) + 0.04 * Math.sin(a * 3); if (i) s.lineTo(Math.cos(a) * k, Math.sin(a) * k); else s.moveTo(Math.cos(a) * k, Math.sin(a) * k); }
  }, 0.16, 0.15);
  const bojo = useExtrusao((s) => { s.moveTo(0, 0.5); s.lineTo(0.2, 0.5); s.bezierCurveTo(0.72, 0.5, 0.72, -0.2, 0.2, -0.2); s.lineTo(0, -0.2); s.closePath(); }, 0.06, 0.03);
  const perna = useExtrusao((s) => { s.moveTo(0, 0.4); s.quadraticCurveTo(0.2, -0.1, 0.62, -0.35); s.quadraticCurveTo(-0.02, -0.2, -0.2, 0.36); s.closePath(); }, 0.06, 0.03);
  const cera = <Argila cor={C.vinho} brilho={1} />;
  return (
    <group>
      <mesh geometry={borda} castShadow receiveShadow>{cera}</mesh>
      <mesh position={[0, 0, 0.23]}><torusGeometry args={[1.08, 0.07, 24, 96]} />{cera}</mesh>
      <group position={[0.1, 0, 0.26]}>
        {LETRA.map(([x, y, w, h]) => <RoundedBox key={x} args={[w, h, 0.12]} radius={0.04} position={[x, y, 0]} castShadow>{cera}</RoundedBox>)}
        <mesh geometry={bojo} position={[0.1, 0.27, 0]} castShadow>{cera}</mesh><mesh geometry={perna} position={[0.22, -0.36, 0]} castShadow>{cera}</mesh>
      </group>
    </group>
  );
}

/** Tinteiro: gota de tinta que balança sozinha e pula quando alguém entra na lista. */
export function Gota({ cor, fase = 0, pulo = false }: { cor: string; fase?: number; pulo?: boolean }) {
  const g = useRef<THREE.Group>(null), olhos = useRef<THREE.Group>(null);
  const olho = cor === C.tinta ? C.papel : C.tinta; // tinta preta ganha olhos de papel
  const geo = useMemo(() => {
    const p = new THREE.SplineCurve([[0, -0.95], [0.5, -0.9], [0.88, -0.55], [0.92, -0.1], [0.66, 0.38], [0.34, 0.8], [0.14, 1.15], [0, 1.36]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(48);
    p[0].x = 0; p[p.length - 1].x = 0;
    const l = new THREE.LatheGeometry(p, 72), a = l.attributes.position;
    for (let i = 0; i < a.count; i++) { const y = a.getY(i); if (y > 0.4) a.setX(i, a.getX(i) + (y - 0.4) ** 2 * 0.28); }
    l.computeVertexNormals();
    return l;
  }, []);
  useFrame(({ clock }) => {
    if (!g.current || !olhos.current) return;
    const t = clock.elapsedTime * 1.6 + fase, s = Math.sin(t), q = pulo ? Math.abs(Math.sin(t * 3)) : 0;
    g.current.position.y = s * 0.05 + q * 0.35;
    g.current.scale.set(1 - s * 0.02, 1 + s * 0.03, 1 - s * 0.02);
    g.current.rotation.z = Math.sin(t * 0.5) * 0.04;
    olhos.current.scale.y = Math.sin(clock.elapsedTime * 0.9 + fase * 2) > 0.985 ? 0.1 : 1;
  });
  return (
    <group ref={g}>
      <mesh geometry={geo} castShadow receiveShadow><Argila cor={cor} brilho={1} contorno={3.2} /></mesh>
      <group ref={olhos} position={[0, -0.12, 0.89]}>
        {[-0.28, 0.28].map((x) => <group key={x} position={[x, 0, 0]}><mesh scale={[1, 1.3, 0.5]}><sphereGeometry args={[0.105, 24, 24]} /><meshStandardMaterial color={olho} roughness={0.3} /></mesh><mesh position={[0.035, 0.06, 0.05]}><sphereGeometry args={[0.03, 12, 12]} /><meshBasicMaterial color={olho === C.tinta ? "#fff" : C.tinta} /></mesh></group>)}
      </group>
      <mesh position={[0, -0.36, 0.93]} rotation={[0.2, 0, Math.PI]}><torusGeometry args={[0.1, 0.022, 10, 24, Math.PI]} /><meshStandardMaterial color={olho} /></mesh>
    </group>
  );
}
