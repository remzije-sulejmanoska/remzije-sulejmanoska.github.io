import { useEffect, useRef } from 'react';
import * as T from 'three';

const N = 4500;
const SECTIONS = ['top', 'research', 'publications', 'projects', 'experience', 'contact'];
const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
// One shape per section: neural sphere, knot, data layers, cube lattice, helix, ring
const SHAPES = [
  (i) => { const y = 1 - (2 * i) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996, s = i % 5 ? 3.4 : 2; return [Math.cos(a) * r * s, y * s, Math.sin(a) * r * s]; },
  (i) => { const t = (i / N) * Math.PI * 2, r = 2 + Math.cos(3 * t), j = (k) => (rnd(i, k) - 0.5) * 0.5; return [r * Math.cos(2 * t) + j(1), r * Math.sin(2 * t) + j(2), Math.sin(3 * t) * 1.5 + j(3)]; },
  (i) => { const x = ((i % 30) / 29 - 0.5) * 6.4, z = ((Math.floor(i / 30) % 30) / 29 - 0.5) * 6.4, l = Math.floor(i / 900); return [x, (l - 2) * 1.2 + Math.sin(x + z + l) * 0.3, z]; },
  (i) => [i % 17, Math.floor(i / 17) % 17, Math.floor(i / 289)].map((v) => (v / 16 - 0.5) * 5),
  (i) => { const t = (i / N) * Math.PI * 9, s = i % 2 ? Math.PI : 0, m = i % 9 ? 1 : rnd(i, 4) * 2 - 1; return [Math.cos(t + s) * 1.8 * m, (i / N - 0.5) * 8, Math.sin(t + s) * 1.8 * m]; },
  (i) => { const a = rnd(i, 1) * Math.PI * 2, b = rnd(i, 2) * Math.PI * 2, r = 3.2 + Math.cos(b) * 0.6; return [Math.cos(a) * r, Math.sin(a) * r, Math.sin(b) * 0.6]; },
];

export default function Scene3D() {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    let R;
    try { R = new T.WebGLRenderer({ alpha: true }); } catch { return; }
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    host.appendChild(R.domElement);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const S = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, 0.1, 100);
    cam.position.z = 11;
    const targets = SHAPES.map((f) => new Float32Array(Array.from({ length: N }, (_, i) => f(i)).flat()));
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), c = new T.Color();
    for (let i = 0; i < N; i++) {
      pos.set([(rnd(i, 7) - 0.5) * 24, (rnd(i, 8) - 0.5) * 16, (rnd(i, 9) - 0.5) * 12], i * 3);
      c.set(i % 7 === 0 ? '#5eead4' : i % 3 === 0 ? '#f0abfc' : '#8b8cff').toArray(col, i * 3);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const mat = new T.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
    const cloud = new T.Points(geo, mat);
    cloud.frustumCulled = false; S.add(cloud);
    let mx = 0, my = 0, frame = 0, shape = 0, wide = true;
    const pick = () => {
      shape = 0;
      SECTIONS.forEach((id, i) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.5) shape = i; });
    };
    const draw = (t = 0) => {
      const to = targets[shape], k = still ? 1 : 0.045;
      for (let i = 0; i < pos.length; i++) pos[i] += (to[i] - pos[i]) * k;
      geo.attributes.position.needsUpdate = true;
      const hero = shape === 0;
      cloud.position.x += ((wide ? (hero ? 2.8 : 4.2) : 0) - cloud.position.x) * k;
      cloud.rotation.y = t / 7000 + mx * 0.7; cloud.rotation.x = 0.25 + my * 0.5;
      mat.opacity = hero ? (wide ? 1 : 0.5) : 0.35;
      R.render(S, cam);
    };
    const size = () => { R.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; wide = innerWidth > 1024; cam.position.z = Math.max(11, 9 / cam.aspect); cam.updateProjectionMatrix(); pick(); draw(); };
    const move = (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const scroll = () => { pick(); if (still) draw(); };
    size();
    addEventListener('resize', size); addEventListener('scroll', scroll, { passive: true }); addEventListener('pointermove', move);
    if (!still) { const loop = (t) => { draw(t); frame = requestAnimationFrame(loop); }; frame = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', size); removeEventListener('scroll', scroll); removeEventListener('pointermove', move); geo.dispose(); mat.dispose(); R.dispose(); R.domElement.remove(); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />;
}
