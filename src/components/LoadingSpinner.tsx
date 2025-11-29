import React from 'react';
import './LoadingSpinner.css';

export default function LoadingSpinner() {
	return (
		<div className='spinner-container' role='status' aria-label='Cargando'>
			<div className='spinner'>
				{/* Cubo 3D CSS puro */}
				<div className='cube'>
					<div className='face front'></div>
					<div className='face back'></div>
					<div className='face right'></div>
					<div className='face left'></div>
					<div className='face top'></div>
					<div className='face bottom'></div>
				</div>
			</div>
			<span className='sr-only'>Cargando experiencia 3D...</span>
		</div>
	);
}
