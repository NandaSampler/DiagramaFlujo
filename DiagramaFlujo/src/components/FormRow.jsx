export default function FormRow({
  label,
  type = "number",
  step = "any",
  value,
  onChange,
  min,
  max,
  placeholder,
}) {
  return (
    <label className="form-row">
      <span>{label}</span>
      <input
        type={type}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        min={min}
        max={max}
        placeholder={placeholder}
        inputMode={type === "number" ? "decimal" : undefined}
      />
    </label>
  );
}
