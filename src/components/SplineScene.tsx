import React, { useEffect, useRef } from 'react';
import type { Application } from '@splinetool/runtime';

interface SplineSceneProps {
	sceneUrl: string;
	className?: string;
}

export default function SplineScene({ sceneUrl, className }: SplineSceneProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const splineRef = useRef<Application | null>(null);

	useEffect(() => {
		let isMounted = true;

		async function loadSpline() {
			try {
				const { Application } = await import('@splinetool/runtime');

				if (!canvasRef.current || !isMounted) return;

				const app = new Application(canvasRef.current);
				splineRef.current = app;

				// Cargar escena
				await app.load(sceneUrl);

				// Optimizar para performance
				app.setSize(
					canvasRef.current.offsetWidth,
					canvasRef.current.offsetHeight
				);
			} catch (error) {
				console.error('Error loading Spline:', error);
			}
		}

		loadSpline();

		// Cleanup
		return () => {
			isMounted = false;
			if (splineRef.current) {
				splineRef.current.dispose();
			}
		};
	}, [sceneUrl]);

	return (
		<canvas
			ref={canvasRef}
			className={className}
			style={{ width: '100%', height: '100%', display: 'block' }}
		/>
	);
}
