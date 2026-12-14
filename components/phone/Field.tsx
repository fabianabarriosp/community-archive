// Fabiana — text field (one line or more lines).
import './phone.css';

type Props = {
  label: string; name: string; placeholder?: string; optional?: boolean;
  multiline?: boolean; type?: string; value: string; onChange: (v: string) => void; required?: boolean;
};

export default function Field({ label, name, placeholder, optional, multiline, type = 'text', value, onChange, required }: Props) {
  return (
    <label className="ph-field">
      <span className="ph-field__label">{label}{optional && <span className="ph-field__optional">optional</span>}</span>
      {multiline
        ? <textarea className="ph-field__input" name={name} rows={3} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
        : <input className="ph-field__input" name={name} type={type} placeholder={placeholder} value={value} required={required} onChange={e => onChange(e.target.value)} />}
    </label>
  );
}
