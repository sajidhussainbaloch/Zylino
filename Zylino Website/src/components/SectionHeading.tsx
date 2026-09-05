import './SectionHeading.css';

type SectionHeadingProps = {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({ label, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div
      className="section-heading"
      style={align === 'center' ? { textAlign: 'center' } : undefined}
    >
      {label && <div className="section-heading__label">{label}</div>}
      <h2 className="section-heading__title">{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}
