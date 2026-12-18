"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Full-screen fixed particle cloud that morphs between shapes as the page scrolls.
 * Sections opt in with data-scene="<shape>" and data-side="left|center|right".
 *
 * Performance notes:
 *  - Every shape is uploaded once as its own attribute; the morph runs entirely on the GPU,
 *    so the CPU does no per-particle work per frame.
 *  - Section positions are measured only on resize / layout change, never per frame.
 *  - Scroll progress is smoothed, so morphs glide instead of snapping.
 */

type Shape = "sphere" | "cube" | "knot" | "helix" | "galaxy";
const SHAPES: Shape[] = ["sphere", "cube", "knot", "helix", "galaxy"];
const SIDE_X: Record<string, number> = { left: -0.5, center: 0, right: 0.5 };

function sphere(n: number) {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const shell = Math.random() < 0.82 ? 1 : Math.cbrt(Math.random());
    const R = 1.55 * shell;
    out[i * 3] = Math.cos(th) * r * R;
    out[i * 3 + 1] = y * R;
    out[i * 3 + 2] = Math.sin(th) * r * R;
  }
  return out;
}

function cube(n: number) {
  const out = new Float32Array(n * 3);
  const s = 1.15;
  for (let i = 0; i < n; i++) {
    const axis = Math.floor(Math.random() * 3);
    const sign = Math.random() < 0.5 ? -1 : 1;
    const p = [(Math.random() * 2 - 1) * s, (Math.random() * 2 - 1) * s, (Math.random() * 2 - 1) * s];
    p[axis] = sign * s;
    // a few points on edges for crisper silhouette
    if (Math.random() < 0.25) p[(axis + 1) % 3] = (Math.random() < 0.5 ? -1 : 1) * s;
    out.set(p, i * 3);
  }
  return out;
}

function knot(n: number) {
  const geo = new THREE.TorusKnotGeometry(1.05, 0.3, 600, 40);
  const pos = geo.getAttribute("position");
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = Math.floor(Math.random() * pos.count);
    out[i * 3] = pos.getX(k) + (Math.random() - 0.5) * 0.04;
    out[i * 3 + 1] = pos.getY(k) + (Math.random() - 0.5) * 0.04;
    out[i * 3 + 2] = pos.getZ(k) + (Math.random() - 0.5) * 0.04;
  }
  geo.dispose();
  return out;
}

function helix(n: number) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = Math.random();
    const strand = Math.random() < 0.5 ? 0 : Math.PI;
    const a = t * Math.PI * 6 + strand;
    const rung = Math.random() < 0.18;
    const r = rung ? (Math.random() * 2 - 1) * 0.75 : 0.75 + (Math.random() - 0.5) * 0.06;
    out[i * 3] = Math.cos(a) * r;
    out[i * 3 + 1] = (t - 0.5) * 3.6;
    out[i * 3 + 2] = Math.sin(a) * r;
  }
  return out;
}

function galaxy(n: number) {
  const out = new Float32Array(n * 3);
  const arms = 3;
  for (let i = 0; i < n; i++) {
    const r = Math.pow(Math.random(), 0.7) * 2.6;
    const arm = ((i % arms) / arms) * Math.PI * 2;
    const spin = r * 1.4;
    const j = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.35;
    out[i * 3] = Math.cos(arm + spin) * r + j();
    out[i * 3 + 1] = j() * 0.6;
    out[i * 3 + 2] = Math.sin(arm + spin) * r + j();
  }
  return out;
}

const BUILDERS: Record<Shape, (n: number) => Float32Array> = { sphere, cube, knot, helix, galaxy };

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uIntro;
  uniform float uT;
  uniform float uWA[5];
  uniform float uWB[5];
  attribute float aRand;
  attribute vec3 aS0;
  attribute vec3 aS1;
  attribute vec3 aS2;
  attribute vec3 aS3;
  attribute vec3 aS4;
  varying float vAlpha;
  varying vec3 vColor;

  float smooth01(float t) { t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }

  void main() {
    vec3 A = aS0 * uWA[0] + aS1 * uWA[1] + aS2 * uWA[2] + aS3 * uWA[3] + aS4 * uWA[4];
    vec3 B = aS0 * uWB[0] + aS1 * uWB[1] + aS2 * uWB[2] + aS3 * uWB[3] + aS4 * uWB[4];

    // per-particle stagger gives an organic, swirling morph
    float ti = smooth01((uT - aRand * 0.35) / 0.65);
    vec3 target = mix(A, B, ti);
    // particles bloom outward a little mid-flight, then settle into the new shape
    float flight = sin(ti * 3.14159);
    target += normalize(target + 0.0001) * flight * (0.12 + aRand * 0.22);

    // staggered assemble on load
    float intro = smooth01((uIntro - aRand * 0.3) / 0.7);
    vec3 p = mix(position, target, intro);

    p += normalize(p + 0.0001) * sin(uTime * 0.9 + aRand * 6.2831) * 0.018;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aRand * 0.9) / -mv.z;
    vAlpha = (0.35 + 0.65 * aRand) * (0.6 + 0.4 * intro) * (1.0 + flight * 0.35);
    vColor = mix(vec3(0.42, 0.36, 1.0), vec3(0.86, 0.86, 1.0), smoothstep(0.35, 1.0, aRand));
  }
`;

const fragment = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vAlpha);
  }
`;

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

type Anchor = { top: number; bottom: number; shape: number; side: number };

export default function ParticleField() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const N = small ? 3500 : 7000;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    // soft glowing points don't benefit from >1.5x, and fill-rate is the main cost
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.opacity = "0"; // faded in by the render loop
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 50);
    camera.position.z = 6;

    // start scattered so the sphere "assembles" on load
    const scatter = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i++) scatter[i] = (Math.random() - 0.5) * 14;

    const rand = new Float32Array(N);
    for (let i = 0; i < N; i++) rand[i] = Math.random();

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(scatter, 3));
    geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    SHAPES.forEach((s, i) => geometry.setAttribute(`aS${i}`, new THREE.BufferAttribute(BUILDERS[s](N), 3)));

    const wA = [1, 0, 0, 0, 0];
    const wB = [1, 0, 0, 0, 0];
    const material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: small ? 16 : 20 },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uIntro: { value: reduced ? 1 : 0 },
        uT: { value: 0 },
        uWA: { value: wA },
        uWB: { value: wB },
      },
    });

    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Cache section geometry; re-measure only when layout changes.
    let anchors: Anchor[] = [];
    const measure = () => {
      const y = window.scrollY;
      anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]")).map((n) => {
        const r = n.getBoundingClientRect();
        return {
          top: r.top + y,
          bottom: r.bottom + y,
          shape: Math.max(0, SHAPES.indexOf(n.dataset.scene as Shape)),
          side: SIDE_X[n.dataset.side ?? "center"] ?? 0,
        };
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      measure();
    };
    window.addEventListener("resize", onResize);

    // Continuous scene progress: 0 = first scene, 1 = second scene, 1.5 = halfway between 2nd and 3rd...
    const readProgress = () => {
      if (!anchors.length) return 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      for (let i = 0; i < anchors.length; i++) {
        // A scene holds while its section fills the viewport, and morphs into the next across the gap.
        const start = anchors[i].top - y;
        const end = anchors[i].bottom - y - vh;
        if (i === 0 && start >= 0) return 0;
        if (start <= 0 && end >= 0) return i;
        const next = anchors[i + 1];
        if (next && end < 0 && next.top - y > 0) {
          const raw = -end / (next.top - y - end);
          return i + ease(clamp01((raw - 0.15) / 0.7));
        }
      }
      return anchors.length - 1;
    };

    let progress = readProgress();
    let scale = 1;
    let opacity = 0;
    let lastOpacity = "";
    let raf = 0;
    let last = performance.now();
    const introStart = last;
    let time = 0;

    const tick = (now: number) => {
      // time-based (not per-frame) so motion is identical at 60Hz, 120Hz or on throttled devices
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      time += dt;
      const k = (base: number) => 1 - Math.pow(base, dt * 60);

      material.uniforms.uTime.value = time;
      material.uniforms.uIntro.value = reduced ? 1 : clamp01((now - introStart) / 2400);

      progress += (readProgress() - progress) * (reduced ? 1 : k(0.9));
      const maxIdx = Math.max(0, anchors.length - 1);
      const p = Math.min(Math.max(progress, 0), maxIdx);
      const ia = Math.floor(p);
      const ib = Math.min(ia + 1, maxIdx);
      const t = p - ia;
      const a = anchors[ia];
      const b = anchors[ib];
      for (let s = 0; s < 5; s++) {
        wA[s] = a && a.shape === s ? 1 : 0;
        wB[s] = b && b.shape === s ? 1 : 0;
      }
      if (!a) wA[0] = wB[0] = 1;
      material.uniforms.uT.value = t;

      // position the cloud left / centre / right of the viewport
      const halfW = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;
      const wide = camera.aspect > 1;
      const sideA = wide && a ? a.side : 0;
      const sideB = wide && b ? b.side : 0;
      group.position.x = (sideA + (sideB - sideA) * t) * halfW;

      scale += ((wide ? 1 : 0.8) - scale) * k(0.92);
      opacity += ((wide ? 1 : 0.55) - opacity) * k(0.92);
      group.scale.setScalar(scale);
      const o = opacity.toFixed(2);
      if (o !== lastOpacity) {
        renderer.domElement.style.opacity = o;
        lastOpacity = o;
      }

      mouse.x += (mouse.tx - mouse.x) * k(0.95);
      mouse.y += (mouse.ty - mouse.y) * k(0.95);
      group.rotation.y = time * 0.12 + mouse.x * 0.35;
      group.rotation.x = 0.15 + mouse.y * 0.2;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
}
