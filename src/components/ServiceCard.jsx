import { ArrowRight } from 'lucide-react';
import { Button } from './Button.jsx';
import { MediaFrame } from './MediaFrame.jsx';

export function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <div className="service-card-media">
        <MediaFrame
          mediaType={service.mediaType}
          src={service.image}
          alt={service.imageAlt || service.shortTitle}
          aspect="landscape"
        />
      </div>
      <div className="service-card-body">
        <div>
          <div className="service-card-meta">
            <span className="service-index">{service.number}</span>
          </div>
          <h3 className="service-card-title">{service.shortTitle}</h3>
          <p className="service-card-description">{service.shortDescription}</p>
        </div>
        <div className="service-card-footer">
          <Button to={`/services#${service.id}`} variant="text">
            Learn More
            <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}
