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
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 320;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 7.5);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Outer dodecahedron wireframe (Pure White)
      const outerGeo = new THREE.DodecahedronGeometry(2.15, 0);
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.34,
      });
      const outer = new THREE.Mesh(outerGeo, outerMat);
      group.add(outer);

      // Inner icosahedron core (Silver-White)
      const innerGeo = new THREE.IcosahedronGeometry(1.28, 1);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xd4d4d8,
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      });
      const inner = new THREE.Mesh(innerGeo, innerMat);
      group.add(inner);

      // Vertex nodes (White)
      const nodeMat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.1,
        transparent: true,
        opacity: 0.9,
      });
      const nodes = new THREE.Points(outerGeo, nodeMat);
      group.add(nodes);

      // Single surgical Emerald Equator Ring
      const ringGeo = new THREE.TorusGeometry(2.68, 0.018, 12, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.55,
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
        const w = container.clientWidth || 320;
        const h = container.clientHeight || 320;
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

          outer.rotation.y = t * 0.32 + curX;
          outer.rotation.x = t * 0.18 - curY;
          nodes.rotation.copy(outer.rotation);

          inner.rotation.y = -t * 0.42 + curX * 0.6;
          inner.rotation.x = t * 0.22 - curY * 0.6;

          ring.rotation.z = t * 0.32;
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
      <div className="w-full h-56 flex items-center justify-center">
        <div className="w-32 h-32 rounded-3xl border border-white/30 rotate-45 flex items-center justify-center animate-spin-slow">
          <div className="w-16 h-16 border border-emerald-500/60 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-56 sm:h-64 cursor-grab active:cursor-grabbing"
      title="Move cursor to rotate 3D neural core"
    />
  );
};

export default Skills3DCore;
