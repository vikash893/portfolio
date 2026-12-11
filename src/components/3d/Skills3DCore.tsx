import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const Skills3DCore: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;

    try {
      const width = container.clientWidth || 300;
      const height = container.clientHeight || 240;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 7.6);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Outer dodecahedron wireframe (Electric Blue)
      const outerGeo = new THREE.DodecahedronGeometry(2.15, 0);
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0x477bff,
        wireframe: true,
        transparent: true,
        opacity: 0.42,
      });
      const outer = new THREE.Mesh(outerGeo, outerMat);
      group.add(outer);

      // Inner icosahedron core (Cool Ice)
      const innerGeo = new THREE.IcosahedronGeometry(1.26, 1);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xf4f7ff,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      });
      const inner = new THREE.Mesh(innerGeo, innerMat);
      group.add(inner);

      // Vertex nodes (Soft Cyan)
      const nodeMat = new THREE.PointsMaterial({
        color: 0x56d9ff,
        size: 0.11,
        transparent: true,
        opacity: 0.9,
      });
      const nodes = new THREE.Points(outerGeo, nodeMat);
      group.add(nodes);

      // Neon Green Equator Ring
      const ringGeo = new THREE.TorusGeometry(2.68, 0.018, 12, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x20d9a0,
        transparent: true,
        opacity: 0.58,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * 0.38;
      group.add(ring);

      let targetX = 0;
      let targetY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        targetX = nx * 1.4;
        targetY = ny * 1.2;
      };

      const onPointerLeave = () => {
        targetX = 0;
        targetY = 0;
      };

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 300;
        const h = container.clientHeight || 240;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      container.addEventListener('pointermove', onPointerMove);
      container.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      let curX = 0;
      let curY = 0;

      const animate = () => {
        const t = clock.getElapsedTime();

        if (!prefersReducedMotion) {
          curX += (targetX - curX) * 0.08;
          curY += (targetY - curY) * 0.08;

          outer.rotation.y = t * 0.28 + curX;
          outer.rotation.x = t * 0.16 - curY;
          nodes.rotation.copy(outer.rotation);

          inner.rotation.y = -t * 0.38 + curX * 0.6;
          inner.rotation.x = t * 0.2 - curY * 0.6;

          ring.rotation.z = t * 0.28;
          ring.rotation.y = curX * 0.4;
        }

        renderer?.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        cancelAnimationFrame(frameId);
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('resize', onResize);

        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        nodeMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();

        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentElement === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setFallback(true);
    }
  }, []);

  if (fallback) {
    return (
      <div className="w-full h-52 flex items-center justify-center">
        <div className="w-28 h-28 rounded-3xl border border-[#477BFF]/40 rotate-45 flex items-center justify-center animate-spin-slow">
          <div className="w-14 h-14 border border-[#20D9A0]/60 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-52 sm:h-56 cursor-grab active:cursor-grabbing"
      title="Move cursor to inspect 3D tech core"
    />
  );
};

export default Skills3DCore;
