// SHARED — change only together with Coralie.
import './ui.css';

export default function Tag({ children, dot = true, dark = false }: { children: string; dot?: boolean; dark?: boolean }) {
  return (
    <span className={`ui-tag${dark ? ' ui-tag--dark' : ''}`}>
      {dot && <span className="ui-tag__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
