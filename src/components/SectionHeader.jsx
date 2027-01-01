export default function SectionHeader({ number, label, title, rightText }) {
  return (
    <header className="section-header">
      <div className="section-header__top">
        <span className="section-header__number">{number}</span>
        <span className="section-header__line" />
        <span className="section-header__label">{label}</span>
      </div>
      <div className="section-header__title-row">
        <h2 className="section-header__title">{title}</h2>
        {rightText && <p className="section-header__right">{rightText}</p>}
      </div>
    </header>
  );
}