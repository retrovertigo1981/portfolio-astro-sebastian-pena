import React, { useState } from 'react';
import './ContactForm.css';

export default function ContactForm() {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
	});

	const [status, setStatus] = useState<
		'idle' | 'sending' | 'success' | 'error'
	>('idle');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus('sending');

		// Simular envío (reemplazar con tu endpoint)
		try {
			await new Promise((resolve) => setTimeout(resolve, 1500));
			setStatus('success');
			setFormData({ name: '', email: '', message: '' });
		} catch {
			setStatus('error');
		} finally {
			setTimeout(() => setStatus('idle'), 3000);
		}
	};

	return (
		<form onSubmit={handleSubmit} className='contact-form' noValidate>
			<div className='form-group'>
				<input
					type='text'
					id='name'
					required
					value={formData.name}
					onChange={(e) => setFormData({ ...formData, name: e.target.value })}
					placeholder=' '
				/>
				<label htmlFor='name'>Nombre</label>
				<span className='focus-line'></span>
			</div>

			<div className='form-group'>
				<input
					type='email'
					id='email'
					required
					value={formData.email}
					onChange={(e) => setFormData({ ...formData, email: e.target.value })}
					placeholder=' '
				/>
				<label htmlFor='email'>Email</label>
				<span className='focus-line'></span>
				<span className='error-message'>Email inválido</span>
			</div>

			<div className='form-group'>
				<textarea
					id='message'
					rows={5}
					required
					value={formData.message}
					onChange={(e) =>
						setFormData({ ...formData, message: e.target.value })
					}
					placeholder=' '
				/>
				<label htmlFor='message'>Mensaje</label>
				<span className='focus-line'></span>
			</div>

			<button
				type='submit'
				className='submit-btn'
				disabled={status === 'sending'}
			>
				<span className='btn-text'>
					{status === 'sending' ? 'Enviando...' : 'Enviar Mensaje'}
				</span>

				{/* Partículas 3D en hover */}
				<canvas className='btn-particles' aria-hidden='true'></canvas>
			</button>

			{status === 'success' && (
				<div className='status-message success' role='alert'>
					✓ Mensaje enviado con éxito
				</div>
			)}

			{status === 'error' && (
				<div className='status-message error' role='alert'>
					✗ Error al enviar. Intentá de nuevo.
				</div>
			)}
		</form>
	);
}
