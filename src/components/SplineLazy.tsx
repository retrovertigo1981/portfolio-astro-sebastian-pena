// src/components/SplineLazy.tsx
import { lazy, Suspense } from 'react';
import LoadingSpinner from './LoadingSpinner.tsx';

const SplineScene = lazy(() => import('./SplineScene.tsx'));

export default function SplineLazy(props: any) {
	return (
		<Suspense fallback={<LoadingSpinner />}>
			<SplineScene {...props} />
		</Suspense>
	);
}
