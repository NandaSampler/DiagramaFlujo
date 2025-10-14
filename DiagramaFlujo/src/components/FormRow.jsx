import { useId, useState } from "react";
export default function FormRow({
  label,
  type = "number",
  value,
  onChange,
  min,
  max,
  placeholder,
  integer = false,
  required = true,
  step,          // si quieres forzar uno distinto
  help,   
  disabled = false       // texto auxiliar opcional
}) {
  const id = useId();
  const [error, setError] = useState("");

  const actualStep = step ?? (integer ? 1 : "any");

  // bloquea caracteres inválidos en <input type="number">
  function handleKeyDown(e) {
    const invalid = ["e", "E", "+"]; // '-' lo controlamos aparte
    if (invalid.includes(e.key)) e.preventDefault();
    if (integer && e.key === ".") e.preventDefault();
    if (min !== undefined && Number(min) >= 0 && e.key === "-") e.preventDefault();
  }

  function handleChange(e) {
    let v = e.target.value;

    // permitir borrar
    if (v === "") {
      setError(required ? "Requerido" : "");
      onChange(v);
      return;
    }

    // normalizar coma decimal
    v = v.replace(",", ".");

    // validar patrón
    const regex = integer ? /^\d+$/ : /^\d*\.?\d*$/;
    if (!regex.test(v)) {
      setError(integer ? "Solo enteros ≥ 0" : "Solo números (use . para decimales)");
      return; // no propagamos cambios inválidos
    }

    // límites
    const num = Number(v);
    if (Number.isNaN(num)) {
      setError("Valor no numérico");
      return;
    }

    if (min !== undefined && num < Number(min)) {
      setError(`Mínimo ${min}`);
    } else if (max !== undefined && num > Number(max)) {
      setError(`Máximo ${max}`);
    } else {
      setError("");
    }

    onChange(v);
  }

  function handleBlur(e) {
    if (e.target.value === "" && required) {
      const fallback = min !== undefined ? String(min) : "0";
      onChange(fallback);
      setError("");
    } else if (min !== undefined) {
      const n = Number(e.target.value);
      if (!Number.isNaN(n) && n < Number(min)) {
        onChange(String(min));
        setError("");
      }
    }
  }

  return (
    <label className="form-row" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        min={min}
        max={max}
        step={actualStep}
        placeholder={placeholder}
        inputMode={integer ? "numeric" : "decimal"} 
        disabled={disabled} 
      />
      {help && <small className="help">{help}</small>}
      {error && <small className="error">{error}</small>}
    </label>
  );
}
