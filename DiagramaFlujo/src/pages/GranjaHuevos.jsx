import { useState } from "react";
import FormRow from "../components/FormRow.jsx";
import { poissonKnuth, f2 } from "../lib/random.js";

export default function GranjaHuevos() {
  const [nmd, setNmd] = useState(30);
  const [pvh, setPvh] = useState(1.5);  // precio huevo
  const [pvp, setPvp] = useState(5.0);  // precio pollo
  const [lam, setLam] = useState(1.0);  // λ huevos/día

  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState(null);

  function simular() {
    let cd = 0;
    let th = 0, thr = 0, teh = 0, pn = 0, ps = 0, pm = 0;
    const table = [];

    while (cd < Number(nmd)) {
      cd += 1;
      const hpg = poissonKnuth(Number(lam));

      let rotos_d = 0, quedan_d = 0, nacen_d = 0, sobrev_d = 0, mueren_d = 0;

      for (let i = 0; i < hpg; i++) {
        const eh = Math.random();
        if (eh < 0.20) {
          rotos_d += 1;
        } else {
          if (Math.random() < 0.30) {
            nacen_d += 1;
            const ep = Math.random();
            if (ep < 0.20) mueren_d += 1; else sobrev_d += 1;
          } else {
            quedan_d += 1;
          }
        }
      }

      th += hpg; thr += rotos_d; teh += quedan_d; pn += nacen_d; ps += sobrev_d; pm += mueren_d;

      table.push({ cd, hpg, rotos_d, quedan_d, nacen_d, sobrev_d, mueren_d });
    }

    const ingresos_huevo = teh * Number(pvh);
    const ingresos_pollo = ps * Number(pvp);
    const ind = ingresos_huevo + ingresos_pollo;
    const ipd = ind / Number(nmd);

    setRows(table);
    setSummary({ th, thr, teh, pn, ps, pm, ingresos_huevo, ingresos_pollo, ind, ipd });
  }

  return (
    <section>
      <h1 className="page-title">Granja de Huevos y Pollos</h1>

      <div className="form-grid">
        <FormRow label="Días " value={nmd} onChange={setNmd} integer min={1} />
        <FormRow label="Precio por huevo " value={pvh} onChange={setPvh} min={0} />
        <FormRow label="Precio por pollo " value={pvp} onChange={setPvp} min={0} />
        <FormRow label="media huevos/día " value={lam} onChange={setLam} min={0.0001} help="> 0" />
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
                  <th>Día</th><th>Huevos puestos</th><th> Huevos rotos</th><th>Huevos restantes</th>
                  <th>Nacen</th><th>Sobreviven</th><th>Mueren</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.cd}>
                    <td>{r.cd}</td>
                    <td>{r.hpg}</td>
                    <td>{r.rotos_d}</td>
                    <td>{r.quedan_d}</td>
                    <td>{r.nacen_d}</td>
                    <td>{r.sobrev_d}</td>
                    <td>{r.mueren_d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="summary">
            <h3>Resultados totales {nmd} días</h3>
            <ul>
              <li>Huevos totales: <b>{summary.th}</b></li>
              <li>Huevos rotos : <b>{summary.thr}</b></li>
              <li>Huevos que permanecen: <b>{summary.teh}</b></li>
              <li>Pollos nacen : <b>{summary.pn}</b></li>
              <li>Pollos sobreviven : <b>{summary.ps}</b></li>
              <li>Pollos mueren : <b>{summary.pm}</b></li>
              <li>Ingresos por huevos: <b>{f2(summary.ingresos_huevo)} Bs</b></li>
              <li>Ingresos por pollos: <b>{f2(summary.ingresos_pollo)} Bs</b></li>
              <li>Ingreso neto total : <b>{f2(summary.ind)} Bs</b></li>
              <li>Ingreso promedio diario: <b>{f2(summary.ipd)} Bs/día</b></li>
            </ul>
          </div>
        </>
      )}
    </section>
  );
}
