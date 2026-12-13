/* ProjectCard — გაუმჯობესებული ბარათი badge-ებით */
import React from 'react';

export default function ProjectCard({ title, technologies, description, status, statusDone }) {
  const techList = technologies.split(',').map(t => t.trim());

  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-icon">🗂️</div>
        <span className={`project-status-badge ${statusDone ? 'done' : 'wip'}`}>
          {statusDone ? '✅ დასრულებული' : '🔄 მიმდინარე'}
        </span>
      </div>
      <h3 className="project-title">{title}</h3>
      <p className="project-desc">{description}</p>
      <div className="project-techs">
        {techList.map((t, i) => (
          <span key={i} className="tech-tag">{t}</span>
        ))}
      </div>
    </article>
  );
}
