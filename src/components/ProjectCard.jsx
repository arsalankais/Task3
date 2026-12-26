import { ArrowUpRight } from 'lucide-react';
import { MediaFrame } from './MediaFrame.jsx';

export function ProjectCard({ project, onSelect, aspectOverride }) {
  const aspect = aspectOverride || project.aspect || 'landscape';

  return (
    <button
      type="button"
      className="project-card"
      onClick={() => onSelect(project)}
      aria-label={`View concept details for ${project.title}`}
    >
      <div className="project-card-media">
        <MediaFrame
          mediaType={project.mediaType}
          src={project.image}
          alt={project.imageAlt || project.title}
          aspect={aspect}
          plateVariant={project.plateVariant}
          plateTitle={project.plateTitle}
          plateMeta={project.plateMeta}
        />
      </div>
      <div className="project-card-content">
        <div className="project-card-meta">
          <span>{project.category}</span>
          <span aria-hidden="true">/</span>
          <span>Selected Work</span>
        </div>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-description">{project.shortDescription}</p>
        <span className="project-card-action">
          View Concept Details
          <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}
