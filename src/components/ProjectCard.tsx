import React, { useState } from 'react';
import type { Project } from '../types/index.ts';
import './ProjectCard.css';

interface ProjectCardProps {
	project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<article
			className='project-card'
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
			style={{
				transform: isHovered
					? 'rotateY(5deg) translateZ(20px)'
					: 'rotateY(0deg)',
				transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
			}}
		>
			<div className='card-visual'>
				<iframe
					src={project.splineUrl}
					className='spline-iframe'
					loading='lazy'
				/>
			</div>

			<div className='card-content'>
				<h3>{project.title}</h3>
				<p>{project.description}</p>

				<div className='tech-stack'>
					{project.techs.map((tech) => (
						<span key={tech} className='tech-tag'>
							{tech}
						</span>
					))}
				</div>

				<div className='card-actions'>
					<a
						href={project.liveUrl}
						className='btn-live'
						target='_blank'
						rel='noopener noreferrer'
					>
						Ver Live →
					</a>
					<a
						href={project.codeUrl}
						className='btn-code'
						target='_blank'
						rel='noopener noreferrer'
					>
						GitHub
					</a>
				</div>
			</div>
		</article>
	);
}
