export default function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span className="section-label__number">{number}</span>
      <span>{children}</span>
    </div>
  );
}
