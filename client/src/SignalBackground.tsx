import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import * as THREE from 'three';

// Brand colors: edit these to match your site
const COLORS = {
  mauve: '#a0566f',
  coral: '#ee6a5b',
  sage: '#5f9b78',
  ink: '#1a2233',
};

type Props = {
  style?: CSSProperties;
  className?: string;
  /** true = covers the whole browser window and stays in place while the page scrolls */
  fixed?: boolean;
  /** 0 to 1: lower is fainter (default 1) */
  intensity?: number;
};

export default function SignalBackground({ style, className, fixed = false, intensity = 1 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = (canvas.parentElement as HTMLElement) || document.body;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Keep colors identical to the standalone demo on newer three.js versions
    if (THREE.ColorManagement) THREE.ColorManagement.enabled = false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) {
      return; // no WebGL: your normal CSS background stays
    }
    if ('outputColorSpace' in renderer) {
      renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);

    const MAUVE = new THREE.Color(COLORS.mauve);
    const CORAL = new THREE.Color(COLORS.coral);
    const SAGE = new THREE.Color(COLORS.sage);
    const INK = new THREE.Color(COLORS.ink);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 20);
    const group = new THREE.Group();
    scene.add(group);

    const small = window.innerWidth < 700;
    const N = small ? 36 : 70;
    const pts: THREE.Vector3[] = [];
    const kinds: number[] = [];
    for (let i = 0; i < N; i++) {
      pts.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 36,
          (Math.random() - 0.5) * 17,
          (Math.random() - 0.5) * 18 - 3
        )
      );
      const r = Math.random();
      kinds.push(r < 0.1 ? 1 : r < 0.22 ? 2 : 0); // 1 flagged, 2 verified
    }

    // Links between nearby nodes
    const edges: number[][] = [];
    const deg: number[] = new Array(N).fill(0);
    const seg: number[] = [];
    for (let a = 0; a < N; a++) {
      for (let b = a + 1; b < N; b++) {
        if (pts[a].distanceTo(pts[b]) < 7.5 && deg[a] < 4 && deg[b] < 4) {
          edges.push([a, b]);
          deg[a]++;
          deg[b]++;
          seg.push(pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z);
        }
      }
    }
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(seg), 3));
    const lMat = new THREE.LineBasicMaterial({ color: MAUVE, transparent: true, opacity: 0.28 * intensity });
    group.add(new THREE.LineSegments(lGeo, lMat));

    // Soft round points shared by nodes and pulses
    const U = {
      uTime: { value: 0 },
      uScale: { value: 90 },
      uFade: { value: reduce ? intensity : 0 },
    };
    const pMat = new THREE.ShaderMaterial({
      uniforms: U,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        uniform float uTime; uniform float uScale; uniform float uFade;
        attribute vec3 aColor; attribute float aSize; attribute float aKind;
        varying vec3 vCol; varying float vA;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float br = 1.0 + aKind * 0.22 * sin(uTime * 2.2 + position.x);
          gl_PointSize = aSize * br * uScale / -mv.z;
          vCol = aColor;
          vA = clamp(1.0 - (-mv.z - 10.0) / 28.0, 0.25, 1.0) * uFade;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vCol; varying float vA;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.0, d) * 0.32 + smoothstep(0.24, 0.19, d) * 0.7;
          gl_FragColor = vec4(vCol, a * vA);
        }`,
    });
    const makePoints = (count: number) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
      g.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
      g.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(count), 1));
      g.setAttribute('aKind', new THREE.BufferAttribute(new Float32Array(count), 1));
      return g;
    };
    const nGeo = makePoints(N);
    for (let n = 0; n < N; n++) {
      const col = kinds[n] === 1 ? CORAL : kinds[n] === 2 ? SAGE : MAUVE;
      nGeo.attributes.position.setXYZ(n, pts[n].x, pts[n].y, pts[n].z);
      (nGeo.attributes.aColor as THREE.BufferAttribute).setXYZ(n, col.r, col.g, col.b);
      (nGeo.attributes.aSize as THREE.BufferAttribute).setX(
        n,
        kinds[n] === 1 ? 3.6 : kinds[n] === 2 ? 3 : 1.8 + Math.random() * 1.4
      );
      (nGeo.attributes.aKind as THREE.BufferAttribute).setX(n, kinds[n] === 1 ? 1 : 0);
    }
    group.add(new THREE.Points(nGeo, pMat));

    // Signal pulses travelling along links
    const P = Math.min(10, edges.length);
    const pulses: { e: number; t: number; s: number; rev: boolean }[] = [];
    const pGeo = makePoints(P);
    for (let p = 0; p < P; p++) {
      pulses.push({
        e: Math.floor(Math.random() * edges.length),
        t: Math.random(),
        s: 0.12 + Math.random() * 0.18,
        rev: Math.random() < 0.5,
      });
      (pGeo.attributes.aColor as THREE.BufferAttribute).setXYZ(p, INK.r, INK.g, INK.b);
      (pGeo.attributes.aSize as THREE.BufferAttribute).setX(p, 1.5);
    }
    group.add(new THREE.Points(pGeo, pMat));

    // Floating posting cards
    const w = 1.3;
    const h = 1.7;
    const v: number[] = [];
    const s = (x1: number, y1: number, x2: number, y2: number) => v.push(x1, y1, 0, x2, y2, 0);
    s(-w, -h, w, -h); s(w, -h, w, h); s(w, h, -w, h); s(-w, h, -w, -h);
    s(-0.8, 0.9, 0.2, 0.9); s(-0.8, 0.4, 0.8, 0.4); s(-0.8, -0.1, 0.8, -0.1); s(-0.8, -0.6, 0.3, -0.6);
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3));
    const docs: THREE.LineSegments[] = [];
    const docMats: THREE.LineBasicMaterial[] = [];
    const docDefs: [THREE.Color, number, number, number][] = [
      [MAUVE, -12, 5, -4],
      [MAUVE, 10, -5, -8],
      [CORAL, 13, 5.5, -2],
      [SAGE, -6, -6.5, -1],
      [MAUVE, 2, 7, -10],
      [MAUVE, -15, -2, -9],
    ];
    docDefs.forEach((d, k) => {
      if (small && k > 2) return;
      const mat = new THREE.LineBasicMaterial({ color: d[0], transparent: true, opacity: 0.4 * intensity });
      docMats.push(mat);
      const m = new THREE.LineSegments(dg, mat);
      m.position.set(d[1], d[2], d[3]);
      m.userData = { y: d[2], ph: k * 1.3, rx: 0.15 + k * 0.03 };
      group.add(m);
      docs.push(m);
    });

    // Sizing follows the parent element
    const resize = () => {
      const W = fixed ? window.innerWidth : host.clientWidth || window.innerWidth;
      const H = fixed ? window.innerHeight : host.clientHeight || window.innerHeight;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.position.z = W < 700 ? 28 : 20;
      camera.updateProjectionMatrix();
      U.uScale.value = 90 * dpr * (H / 900 + 0.3);
    };
    const ro = new ResizeObserver(resize);
    if (!fixed) ro.observe(host);
    window.addEventListener('resize', resize);
    resize();

    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove);

    let sc = 0;
    let scTarget = 0;
    const onScroll = () => {
      scTarget = window.scrollY;
    };
    if (fixed) window.addEventListener('scroll', onScroll, { passive: true });

    const clock = new THREE.Clock();
    let running = true;
    let raf = 0;
    let last = 0;

    const frame = () => {
      const t = clock.getElapsedTime();
      const dt = Math.min(t - last, 0.05);
      last = t;
      U.uTime.value = t;
      if (!reduce) U.uFade.value = Math.min(1, t / 2.2) * intensity;
      tx += (mx - tx) * 0.04;
      ty += (my - ty) * 0.04;
      sc += (scTarget - sc) * 0.06;
      group.rotation.y = Math.sin(t * 0.08) * 0.28 + tx * 0.18 + sc * 0.0004;
      group.rotation.x = ty * 0.1;
      group.position.y = Math.sin(sc * 0.0012) * 1.5;
      docs.forEach((m) => {
        m.rotation.y = t * 0.2 + m.userData.ph;
        m.rotation.x = Math.sin(t * 0.3 + m.userData.ph) * m.userData.rx;
        m.position.y = m.userData.y + Math.sin(t * 0.5 + m.userData.ph) * 0.5;
      });
      for (let q = 0; q < P; q++) {
        const pu = pulses[q];
        pu.t += pu.s * dt;
        if (pu.t >= 1) {
          pu.t = 0;
          pu.e = Math.floor(Math.random() * edges.length);
          pu.rev = Math.random() < 0.5;
        }
        const ed = edges[pu.e];
        const A = pts[pu.rev ? ed[1] : ed[0]];
        const B = pts[pu.rev ? ed[0] : ed[1]];
        pGeo.attributes.position.setXYZ(
          q,
          A.x + (B.x - A.x) * pu.t,
          A.y + (B.y - A.y) * pu.t,
          A.z + (B.z - A.z) * pu.t
        );
      }
      pGeo.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    const loop = () => {
      if (!running) return;
      frame();
      raf = requestAnimationFrame(loop);
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running) {
        last = clock.getElapsedTime();
        loop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    if (reduce) frame();
    else loop();

    // Cleanup when the component unmounts
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      [lGeo, nGeo, pGeo, dg].forEach((g) => g.dispose());
      [lMat, pMat, ...docMats].forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: fixed ? 'fixed' : 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: fixed ? -1 : 0,
        pointerEvents: 'none',
        display: 'block',
        ...style,
      }}
    />
  );
}