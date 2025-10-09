import { useState } from "react";
import FormRow from "../components/FormRow.jsx";
import { expRand, f1, f2 } from "../lib/random.js";

export default function InventarioAzucar() {
  const [nmd, setNmd] = useState(27);
  const [lam, setLam] = useState(100); // media demanda (kg/día)
  const [cap, setCap] = useState(700);
  const [tre, setTre] = useState(7);
  const [cor, setCor] = useState(100);  // costo orden
  const [cui, setCui] = useState(0.1);  // holding
  const [cua, setCua] = useState(3.5);  // adquisición
  const [puv, setPuv] = useState(5.0);  // precio venta

  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState(null);

  function simular() {
    let cd = 0;
    let inv = Number(cap);       // inicia lleno
    let orden = 0.0;
    let lead = null;
    let arribo = 0.0;

    // acumuladores
    let dazu_total = 0.0;
    let vend_total = 0.0;
    let perd_total = 0.0;
    let cord_total = 0.0;
    let cint_total = 0.0;
    let cadq_total = 0.0;
    let ingr_total = 0.0;

    const table = [];

    while (cd < Number(nmd)) {
      cd += 1;
      arribo = 0.0;
      const inv_ini = inv;

      // (1) arribos
      if (lead !== null) {
        lead -= 1;
        if (lead === 0) {
          arribo = orden;
          inv += arribo;
          orden = 0.0;
          lead = null;
        }
      }

      // (2) demanda ~ Exponencial(lam)
      const dazu = expRand(Number(lam));
      const vendido = Math.min(inv, dazu);
      const perdido = Math.max(0, dazu - vendido);
      inv -= vendido;

      // (3) contabilidad
      dazu_total += dazu;
      vend_total += vendido;
      perd_total += perdido;
      ingr_total += vendido * Number(puv);
      cint_total += inv * Number(cui); // aprox con inventario final

      // (4) revisión cada tre días (excepto el último)
      let orden_hoy = 0.0;
      if (cd % Number(tre) === 0 && cd < Number(nmd)) {
        orden_hoy = Math.max(0, Number(cap) - inv);
        if (orden_hoy > 0) {
          orden = orden_hoy;
          lead = 1 + Math.floor(Math.random() * 3); // 1..3
          cord_total += Number(cor);
          cadq_total += orden * Number(cua);
        } else {
          orden = 0.0;
          lead = null;
        }
      }

      table.push({
        cd,
        arribo,
        inv_ini,
        demanda: dazu,
        vendido,
        perdido,
        orden,
        leadStr: lead === null ? "-" : String(lead),
        inv_fin: inv,
      });
    }

    const ganancia_neta = ingr_total - (cord_total + cadq_total + cint_total);

    setRows(table);
    setSummary({
      demanda: dazu_total,
      vendido: vend_total,
      perdido: perd_total,
      perdidaPct: (100 * (perd_total / Math.max(1e-9, dazu_total))),
      ingresos: ingr_total,
      cord: cord_total,
      cadq: cadq_total,
      cint: cint_total,
      ganancia: ganancia_neta,
    });
  }

  return (
    <section>
      <h1 className="page-title">Inventario de Azúcar</h1>
      <div className="form-grid">
        <FormRow label="Días " value={nmd} onChange={setNmd} integer min={1} />
        <FormRow label="Demanda media" value={lam} onChange={setLam} min={0.0001} help="> 0" />
        <FormRow label="Capacidad (kg)" value={cap} onChange={setCap} integer min={1} />
        <FormRow label="Tiempo revisión en días" value={tre} onChange={setTre} integer min={1} />
        <FormRow label="Costo reorden" value={cor} onChange={setCor} min={0} />
        <FormRow label="Costo inventario" value={cui} onChange={setCui} min={0} />
        <FormRow label="Costo azúcar (Bs/Kg)" value={cua} onChange={setCua} min={0} />
        <FormRow label="Precio venta (Bs/Kg)" value={puv} onChange={setPuv} min={0} />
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
                  <th>Día</th><th>Arribo</th><th>Inv inicial</th><th>Demanda</th>
                  <th>Vendido</th><th>Perdido</th><th>Orden</th><th>Tiempo Pedido</th><th>Inv final</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.cd}>
                    <td>{r.cd}</td>
                    <td>{f1(r.arribo)}</td>
                    <td>{f1(r.inv_ini)}</td>
                    <td>{f1(r.demanda)}</td>
                    <td>{f1(r.vendido)}</td>
                    <td>{f1(r.perdido)}</td>
                    <td>{f1(r.orden)}</td>
                    <td>{r.leadStr}</td>
                    <td>{f1(r.inv_fin)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="summary">
            <h3>Resumen ({nmd} días)</h3>
            <ul>
              <li>Demanda total: <b>{f1(summary.demanda)} kg</b></li>
              <li>Vendido total: <b>{f1(summary.vendido)} kg</b></li>
              <li>Demanda perdida: <b>{f1(summary.perdido)} kg</b> ({f2(summary.perdidaPct)}%)</li>
              <li>Ingresos por ventas: <b>{f2(summary.ingresos)} Bs</b></li>
              <li>Costo de órdenes: <b>{f2(summary.cord)} Bs</b></li>
              <li>Costo de adquisición: <b>{f2(summary.cadq)} Bs</b></li>
              <li>Costo de inventario: <b>{f2(summary.cint)} Bs</b></li>
              <li>GANANCIA NETA: <b>{f2(summary.ganancia)} Bs</b></li>
            </ul>
          </div>
        </>
      )}
    </section>
  );
}
