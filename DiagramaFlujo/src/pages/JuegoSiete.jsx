import { useState } from "react";
import FormRow from "../components/FormRow.jsx";
import { dado, f2 } from "../lib/random.js";

export default function JuegoSiete() {
  const [nmj, setNmj] = useState(10);   // juegos a simular
  const puj = 2.0;                      // pago jugador por juego (entra a la casa)
  const cos7 = 5.0;                     // casa paga si sale 7

  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState(null);

  function simular() {
    let cj = 0;
    let gnc = 0.0;  // ganancia neta casa
    let njgc = 0;   // juegos que gana la casa
    const table = [];

    while (cj < Number(nmj)) {
      cj += 1;
      gnc += puj;

      const d1 = dado();
      const d2 = dado();
      const s = d1 + d2;
      let resultado;

      if (s === 7) {
        gnc -= cos7;
        resultado = "Jugador gana";
      } else {
        njgc += 1;
        resultado = "Casa gana";
      }

      table.push({
        cj, d1, d2, s, resultado, gnc
      });
    }

    const pgc = (njgc / Number(nmj)) * 100.0;

    setRows(table);
    setSummary({ nmj: Number(nmj), njgc, pgc, gnc });
  }

  return (
    <section>
      <h1 className="page-title">Juego de Dados</h1>

      <div className="form-grid">
        <FormRow label="¿Cuántos juegos simular? " value={nmj} onChange={setNmj} integer min={1} />
      </div>


      <div className="actions">
        <button className="btn" onClick={simular}>Simular</button>
      </div>

      {rows.length > 0 && (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Juego</th><th>D1</th><th>D2</th><th>Suma</th>
                  <th>Resultado</th><th>GNC acum (Bs)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.cj}>
                    <td>{r.cj}</td>
                    <td>{r.d1}</td>
                    <td>{r.d2}</td>
                    <td>{r.s}</td>
                    <td>{r.resultado}</td>
                    <td>{f2(r.gnc)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="summary">
            <h3>Resultados</h3>
            <ul>
              <li>N° de juegos: <b>{summary.nmj}</b></li>
              <li>Juegos que gana la casa: <b>{summary.njgc}</b></li>
              <li>% que gana la casa: <b>{f2(summary.pgc)}%</b></li>
              <li>Ganancia neta casa: <b>{f2(summary.gnc)} Bs</b></li>
            </ul>
          </div>
        </>
      )}
    </section>
  );
}
