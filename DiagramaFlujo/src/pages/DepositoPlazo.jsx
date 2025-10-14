import { useState } from "react";
import FormRow from "../components/FormRow.jsx";

function tasaInicialPorTramo(k0) {
  if (k0 <= 10_000) return 0.035;
  if (k0 < 1_000_000) return 0.037;
  return 0.04;
}

function formatMoney(n) {
  if (n === null || n === undefined) return "-";
  return n.toLocaleString("es-BO", { style: "currency", currency: "BOB", maximumFractionDigits: 2 });
}

function formatPct(x) {
  return (Number(x) * 100).toFixed(2) + "%";
}

export default function DepositoPlazo() {
  const [modo, setModo] = useState("auto");
  const [T, setT] = useState(10);       // años (entero)
  const [k0, setK0] = useState(10000);  // capital inicial
  const [i, setI] = useState(0.035);    // tasa anual (solo en manual)

  const [resumen, setResumen] = useState(null);
  const [hist, setHist] = useState([]);

  function simular() {
    console.log("Calcular click"); // diagnóstico
    // Validación rápida
    if (T === "" || k0 === "" || (modo === "manual" && i === "")) {
      alert("Completa todos los campos.");
      return;
    }
    const Tn = Number(T);
    const k0n = Number(k0);
    const tasa = modo === "auto" ? tasaInicialPorTramo(k0n) : Number(i);

    if ([Tn, k0n, tasa].some(Number.isNaN)) {
      alert("Valores inválidos.");
      return;
    }

    let k = k0n;
    let C = 0;
    const historial = [];

    while (C < Tn) {
      const I = k * tasa;
      k = k + I;
      C = C + 1;
      historial.push({ anio: C, tasa, interes: I, capital: k });
    }

    setResumen({ T: Tn, k0: k0n, i: tasa, kFinal: k });
    setHist(historial);
  }

  const tasaAuto = tasaInicialPorTramo(Number(k0 || 0));

  return (
    <section>
      <h1 className="page-title">Depósito a Plazo Fijo</h1>
      <p className="muted">
        Simula un depósito a plazo fijo con interés automático por tramos según el depósito inicial
        o fija tu propia tasa de interés anual.
      </p>

      {/* selector de modo */}
      <div className="mode-row">
        <label className={`mode-pill ${modo === "auto" ? "active" : ""}`}>
          <input
            type="radio"
            name="modo"
            value="auto"
            checked={modo === "auto"}
            onChange={() => setModo("auto")}
          />
          Tasa automática según el depósito inicial
        </label>
        <label className={`mode-pill ${modo === "manual" ? "active" : ""}`}>
          <input
            type="radio"
            name="modo"
            value="manual"
            checked={modo === "manual"}
            onChange={() => setModo("manual")}
          />
          Tasa ingresada manualmente
        </label>
      </div>

      {/* formulario */}
      <div className="form-grid">
        <FormRow label="Años " value={T} onChange={setT} integer min={1} />
        <FormRow label="Capital inicial (k0) Bs" value={k0} onChange={setK0} min={0} />

        {modo === "manual" ? (
          <FormRow
            label="Tasa anual "
            value={i}
            onChange={setI}
            min={0}
            max={1}
            help="Ej: 0.035 = 3.5%"
          />
        ) : (
          <FormRow
            label="Tasa anual"
            type="text"
            value={tasaAuto.toFixed(3)}
            onChange={() => {}}
            disabled={true}                    /* bloqueado en modo tramos */
            help="Se calcula automáticamente según el depósito inicial"
          />
        )}
      </div>

      <div className="actions">
        <button className="btn" onClick={simular}>Calcular</button>
      </div>

      {/* info de tramos */}
      <div className="summary tiers">
        <h3>Tasas por tramos (i)</h3>
        <ul>
          <li><b>k0 ≤ 10,000</b> → <b>3.5%</b> </li>
          <li><b>10,000 &lt; k0 &lt; 1,000,000</b> → <b>3.7%</b> </li>
          <li><b>k0 ≥ 1,000,000</b> → <b>4.0%</b></li>
        </ul>
      </div>

      {/* RESULTADOS */}
      {resumen && (
        <>
          <div className="summary">
            <h3>Resultado</h3>
            <ul>
              <li>Años: <b>{resumen.T}</b></li>
              <li>Capital inicial : <b>{formatMoney(resumen.k0)}</b></li>
              <li>Tasa fija : <b>{formatPct(resumen.i)}</b></li>
              <li>Capital final : <b>{formatMoney(resumen.kFinal)}</b></li>
            </ul>
          </div>

          {hist.length > 0 && (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Año</th>
                    <th>Tasa</th>
                    <th>Interés del año</th>
                    <th>Capital acumulado</th>
                  </tr>
                </thead>
                <tbody>
                  {hist.map((r) => (
                    <tr key={r.anio}>
                      <td>{r.anio}</td>
                      <td>{formatPct(r.tasa)}</td>
                      <td style={{ textAlign: "right" }}>{formatMoney(r.interes)}</td>
                      <td style={{ textAlign: "right" }}>{formatMoney(r.capital)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}
