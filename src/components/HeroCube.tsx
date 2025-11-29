import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCubeProps {
	className?: string;
}

export default function HeroCube({ className }: HeroCubeProps) {
	const mountRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!mountRef.current) return;

		// Setup Three.js minimal
		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
		const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

		renderer.setSize(300, 300);
		renderer.setClearColor(0x000000, 0);
		mountRef.current.appendChild(renderer.domElement);

		// Crear cubo con 6 colores (tecnologías)
		const geometry = new THREE.BoxGeometry(1.2, 1.2, 1.2);
		const materials = [
			new THREE.MeshStandardMaterial({ color: 0x61dafb, metalness: 0.3 }), // React
			new THREE.MeshStandardMaterial({ color: 0x83cd29, metalness: 0.3 }), // Node
			new THREE.MeshStandardMaterial({ color: 0xf7df1e, metalness: 0.3 }), // JS
			new THREE.MeshStandardMaterial({ color: 0x264de4, metalness: 0.3 }), // CSS
			new THREE.MeshStandardMaterial({ color: 0x3776ab, metalness: 0.3 }), // Python
			new THREE.MeshStandardMaterial({ color: 0x8a2be2, metalness: 0.3 }), // Three.js
		];

		const cube = new THREE.Mesh(geometry, materials);
		scene.add(cube);

		// Luz
		const light = new THREE.DirectionalLight(0xffffff, 1);
		light.position.set(2, 2, 2);
		scene.add(light);

		camera.position.z = 3;

		// Animación con scroll
		let scrollY = 0;
		const handleScroll = () => {
			scrollY = window.scrollY;
		};
		window.addEventListener('scroll', handleScroll);

		let frame = 0;
		const animate = () => {
			frame = requestAnimationFrame(animate);

			// Rotación base + scroll-driven
			cube.rotation.x += 0.003;
			cube.rotation.y += 0.005;
			cube.rotation.z = scrollY * 0.001;

			renderer.render(scene, camera);
		};
		animate();

		// Limpieza
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', handleScroll);
			mountRef.current?.removeChild(renderer.domElement);
			renderer.dispose();
			geometry.dispose();
			materials.forEach((m) => m.dispose());
		};
	}, []);

	return <div ref={mountRef} className={className} />;
}
