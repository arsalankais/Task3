import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, X } from 'lucide-react';
import { MediaFrame } from './MediaFrame.jsx';
import { Button } from './Button.jsx';

export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return createPortal(
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-header">
          <div className="project-card-meta">
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span>Selected Work</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} strokeWidth={1.7} />
          </button>
        </div>

        <div className="modal-body">
          <MediaFrame
            mediaType={project.mediaType}
            src={project.image}
            alt={project.imageAlt || project.title}
            aspect={project.mediaType === 'plate' ? 'landscape' : project.aspect}
            plateVariant={project.plateVariant}
            plateTitle={project.plateTitle}
            plateMeta={project.plateMeta}
            loading="eager"
          />

          <div className="modal-details">
            <h2 id="project-modal-title" className="modal-title">
              {project.title}
            </h2>
            <p className="modal-description">{project.fullDescription}</p>
            <p className="modal-description">{project.approach}</p>

            <div className="modal-specs">
              <div className="modal-spec-row">
                <span className="modal-spec-label">Material Palette</span>
                <span className="modal-spec-value">{project.materials}</span>
              </div>
              <div className="modal-spec-row">
                <span className="modal-spec-label">Project Scope</span>
                <span className="modal-spec-value">{project.scope}</span>
              </div>
            </div>

            <div>
              <Button to="/contact" variant="primary" onClick={onClose}>
                Discuss a Similar Space
                <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
