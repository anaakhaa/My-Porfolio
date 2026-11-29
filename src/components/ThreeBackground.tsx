import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Software WebGL guard
    const isSoftwareGl = (() => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xffffff, 0.035);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 2, 8);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Studio environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lighting tailored for White & Pastry Green palette
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe8f5ec, 2.2);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0xa8d5ba, 0xf5faf6, 1.4);
    scene.add(fillLight);

    // Procedural 3D AI Neural Crystal Group
    const neuralGroup = new THREE.Group();

    // Central Core Icosahedron (guard transmission on software WebGL to prevent extra pass warnings)
    const coreGeo = new THREE.IcosahedronGeometry(1.5, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xa8d5ba,
      metalness: 0.12,
      roughness: 0.22,
      transmission: isSoftwareGl ? 0 : 0.7,
      thickness: isSoftwareGl ? 0 : 1.0,
      ior: 1.45,
      clearcoat: 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    neuralGroup.add(coreMesh);

    // Secondary Orbiting Nodes
    const nodeGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x5b9a74,
      metalness: 0.35,
      roughness: 0.3,
    });

    const nodesCount = 18;
    const nodeMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < nodesCount; i++) {
      const mesh = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / nodesCount) * Math.PI * 2;
      const radius = 3.2 + (i % 3) * 0.5;
      mesh.position.set(Math.cos(angle) * radius, Math.sin(i) * 1.5, Math.sin(angle) * radius);
      neuralGroup.add(mesh);
      nodeMeshes.push(mesh);
    }

    // Connecting Lines
    const lineMat = new THREE.LineBasicMaterial({ color: 0x7ab893, transparent: true, opacity: 0.35 });
    const lineGeometries: THREE.BufferGeometry[] = [];
    nodeMeshes.forEach((node, idx) => {
      const nextNode = nodeMeshes[(idx + 3) % nodeMeshes.length];
      const points = [node.position, nextNode.position];
      const geom = new THREE.BufferGeometry().setFromPoints(points);
      lineGeometries.push(geom);
      const line = new THREE.Line(geom, lineMat);
      neuralGroup.add(line);
    });

    scene.add(neuralGroup);

    // Floating Particles Field
    const particleCount = 180;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 20;
      particlePositions[i + 1] = (Math.random() - 0.5) * 20;
      particlePositions[i + 2] = (Math.random() - 0.5) * 20;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x6aa885,
      size: 0.06,
      transparent: true,
      opacity: 0.45,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / 500;
      mouseY = (e.clientY - window.innerHeight / 2) / 500;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      targetRotationX = mouseY * 0.8;
      targetRotationY = mouseX * 0.8 + time * 0.15;

      neuralGroup.rotation.x += (targetRotationX - neuralGroup.rotation.x) * 0.05;
      neuralGroup.rotation.y += (targetRotationY - neuralGroup.rotation.y) * 0.05;

      coreMesh.rotation.y += delta * 0.2;
      particleSystem.rotation.y = time * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      coreGeo.dispose();
      coreMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineMat.dispose();
      lineGeometries.forEach((g) => g.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      envTarget.dispose();
      scene.environment = null;

      if (container && renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-70 z-0"
      style={{ width: '100%', height: '100%' }}
    />
  );
};
