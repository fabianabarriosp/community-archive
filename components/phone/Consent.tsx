// Fabiana — permission checkbox.
import './phone.css';

export default function Consent({ children, checked, onChange }: { children: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="ph-consent">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}
