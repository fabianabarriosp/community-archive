// Fabiana — pick one option (radio buttons that look like big pills).
import './phone.css';

type Props = { legend: string; name: string; options: { value: string; label: string }[]; value: string; onChange: (v: string) => void };

export default function Choice({ legend, name, options, value, onChange }: Props) {
  return (
    <fieldset className="ph-choice">
      <legend className="ph-label" style={{ marginBottom: 10 }}>{legend}</legend>
      {options.map(o => (
        <label key={o.value} className={`ph-choice__option${value === o.value ? ' ph-choice__option--on' : ''}`}>
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}
