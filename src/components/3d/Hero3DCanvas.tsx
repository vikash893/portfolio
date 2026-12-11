import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const Hero3DCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 13.2);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const mainGroup = new THREE.Group();
      const isDesktop = window.innerWidth >= 1024;
      mainGroup.position.x = isDesktop ? 3.55 : 0;
      mainGroup.position.y = isDesktop ? 0.1 : -1.3;
      mainGroup.scale.setScalar(isDesktop ? 1 : 0.72);
      scene.add(mainGroup);

      // 1. Outer Architectural Geodesic Wireframe (Electric Blue / Cool Ice)
      const outerGeo = new THREE.IcosahedronGeometry(3.4, 1);
      const outerWireMat = new THREE.MeshBasicMaterial({
        color: 0x477bff,
        wireframe: true,
        transparent: true,
        opacity: isDesktop ? 0.22 : 0.12,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerWireMat);
      mainGroup.add(outerMesh);

      // 2. Crisp Vertex Nodes (Soft Cyan)
      const vertexPointsMat = new THREE.PointsMaterial({
        color: 0x56d9ff,
        size: 0.085,
        transparent: true,
        opacity: isDesktop ? 0.85 : 0.5,
      });
      const vertexPoints = new THREE.Points(outerGeo, vertexPointsMat);
      mainGroup.add(vertexPoints);

      // 3. Inner TorusKnot Neural Sculpture (Cool White-Ice Wireframe)
      const coreGeo = new THREE.TorusKnotGeometry(1.42, 0.32, 110, 18);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xf4f7ff,
        wireframe: true,
        transparent: true,
        opacity: isDesktop ? 0.16 : 0.09,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      mainGroup.add(coreMesh);

      // 4. Neon Green Core Octahedron Jewel
      const jewelGeo = new THREE.OctahedronGeometry(0.68, 0);
      const jewelMat = new THREE.MeshBasicMaterial({
        color: 0x20d9a0,
        wireframe: true,
        transparent: true,
        opacity: isDesktop ? 0.7 : 0.4,
      });
      const jewelMesh = new THREE.Mesh(jewelGeo, jewelMat);
      mainGroup.add(jewelMesh);

      // 5. Dual Tilted Orbital Rings (Electric Blue + Neon Green)
      const ringGeo1 = new THREE.TorusGeometry(4.35, 0.011, 16, 128);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x477bff,
        transparent: true,
        opacity: isDesktop ? 0.34 : 0.16,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI * 0.36;
      ring1.rotation.y = Math.PI * 0.18;
      mainGroup.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(4.95, 0.01, 16, 128);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0x20d9a0,
        transparent: true,
        opacity: isDesktop ? 0.25 : 0.12,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI * 0.28;
      ring2.rotation.y = -Math.PI * 0.24;
      mainGroup.add(ring2);

      // 6. Subtle Particle Field
      const particleCount = isDesktop ? 720 : 320;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const colorPrimary = new THREE.Color(0xf4f7ff);
      const colorBlue = new THREE.Color(0x477bff);
      const colorCyan = new THREE.Color(0x56d9ff);
      const colorGreen = new THREE.Color(0x20d9a0);

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 28;
        positions[i3 + 1] = (Math.random() - 0.5) * 18;
        positions[i3 + 2] = (Math.random() - 0.5) * 18 - 2;

        const pick = Math.random();
        const chosen =
          pick < 0.5
            ? colorPrimary
            : pick < 0.75
            ? colorBlue
            : pick < 0.9
            ? colorCyan
            : colorGreen;
        colors[i3] = chosen.r;
        colors[i3 + 1] = chosen.g;
        colors[i3 + 2] = chosen.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.052,
        vertexColors: true,
        transparent: true,
        opacity: 0.58,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };

      const handleMouseMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -(e.clientY / window.innerHeight) * 2 + 1;
        targetPointer.x = nx;
        targetPointer.y = ny;
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        const desktop = window.innerWidth >= 1024;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        mainGroup.position.x = desktop ? 3.55 : 0;
        mainGroup.position.y = desktop ? 0.1 : -1.3;
        mainGroup.scale.setScalar(desktop ? 1 : 0.72);
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        const elapsed = clock.getElapsedTime();

        if (!prefersReducedMotion) {
          currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
          currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

          const scrollFactor = Math.min(window.scrollY / 900, 1);

          outerMesh.rotation.y = elapsed * 0.09 + currentPointer.x * 0.3;
          outerMesh.rotation.x = elapsed * 0.05 + currentPointer.y * 0.22;
          vertexPoints.rotation.copy(outerMesh.rotation);

          coreMesh.rotation.y = -elapsed * 0.16 + currentPointer.x * 0.4;
          coreMesh.rotation.x = elapsed * 0.12 - currentPointer.y * 0.25;

          jewelMesh.rotation.y = elapsed * 0.36;
          jewelMesh.rotation.z = elapsed * 0.22;

          ring1.rotation.z = elapsed * 0.13;
          ring2.rotation.z = -elapsed * 0.1;

          mainGroup.position.z = -scrollFactor * 3.5;

          particles.rotation.y = elapsed * 0.015 + currentPointer.x * 0.06;
          particles.rotation.x = currentPointer.y * 0.04;

          camera.position.x = currentPointer.x * 0.45;
          camera.position.y = currentPointer.y * 0.35;
          camera.lookAt(0, 0, 0);
        }

        renderer?.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);

        outerGeo.dispose();
        outerWireMat.dispose();
        vertexPointsMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
        jewelGeo.dispose();
        jewelMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        particleGeo.dispose();
        particleMat.dispose();

        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentElement === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setWebglFailed(true);
    }
  }, []);

  if (webglFailed) {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute right-[10%] top-[22%] w-80 h-80 rounded-full border border-[#477BFF]/25 animate-spin-slow" />
        <div className="absolute right-[13%] top-[26%] w-64 h-64 rounded-full border border-[#20D9A0]/20 animate-pulse-slow" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

export default Hero3DCanvas;
