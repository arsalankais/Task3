export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  as = 'h2',
  className = '',
}) {
  const HeadingTag = as;
  const classes = [
    'section-heading',
    align === 'center' ? 'section-heading--center' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {kicker && <span className="section-kicker">{kicker}</span>}
      <HeadingTag className="section-title">{title}</HeadingTag>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
