/* Projects სექცია */
import React from 'react';
import SectionCard from '../ui/SectionCard';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '../../data/portfolioData';

export default function Projects() {
  return (
    <SectionCard id="projects" title="ჩემი პროექტები">
      {projects.map(project => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </SectionCard>
  );
}

