import { useState } from "react";
import FormRow from "../components/FormRow.jsx";
import { f2 } from "../lib/random.js";

function simularDia(nmh, pvu, cua, cf) {
  let ch = 0;
  let tartcc = 0;
  let cli_tot = 0;
  const horas = [];

  while (ch < nmh) {
    ch += 1;
    const r_llecli = Math.random();
    let llecli = Math.round(4 * r_llecli);
    llecli = Math.max(0, Math.min(4, llecli));
    cli_tot += llecli;

    let vendidos_hora = 0;
    const detalle = [];

    for (let j = 1; j <= llecli; j++) {
      const r = Math.random();
      let artc = 0;
      if (r <= 0.2) artc = 0;
      else if (r <= 0.5) artc = 1;
      else if (r <= 0.9) artc = 2;
      else artc = 3;

      vendidos_hora += artc;
      tartcc += artc;
      detalle.push({ j, r, artc });
    }

    horas.push({ ch, r_llecli, llecli, vendidos_hora, tartcc, detalle });
  }

  const ingresos = tartcc * pvu;
  const costo_var = tartcc * cua;
  const gneta = ingresos - costo_var - cf;

  return { horas, tartcc, cli_tot, gneta, ingresos, costo_var };
}

export default function TiendaHoras() {
  const [nmh, setNmh] = useState(10);
  const [pvu, setPvu] = useState(75);
  const [cua, setCua] = useState(50);
  const [cf, setCf] = useState(300);
  const [ndias, setNdias] = useState(1);

  const [dias, setDias] = useState([]);
  const [totales, setTotales] = useState(null);

  function simular() {
    let total_articulos = 0;
    let total_clientes = 0;
    let total_ganancia = 0;

    const detalleDias = [];

    for (let d = 1; d <= Number(ndias); d++) {
      const r = simularDia(Number(nmh), Number(pvu), Number(cua), Number(cf));
      detalleDias.push({ idx: d, ...r });
      total_articulos += r.tartcc;
      total_clientes += r.cli_tot;
      total_ganancia += r.gneta;
    }

    setDias(detalleDias);
    setTotales({
      total_articulos,
      total_clientes,
      total_ganancia,
      prom_dia: total_ganancia / Number(ndias),
    });
  }

  return (
    <section>
      <h1 className="page-title">Tienda</h1>

      <div className="form-grid">
        <FormRow label="Horas abiertas por día " value={nmh} onChange={setNmh} integer min={1} />
        <FormRow label="Precio venta unidad" value={pvu} onChange={setPvu} min={0} />
        <FormRow label="Costo unitario adquisición" value={cua} onChange={setCua} min={0} />
        <FormRow label="Costos fijos/día" value={cf} onChange={setCf} min={0} />
        <FormRow label="¿Cuántos días simular?" value={ndias} onChange={setNdias} integer min={1} />
      </div>


      <div className="actions">
        <button className="btn" onClick={simular}>Simular</button>
      </div>

      {dias.length > 0 && (
        <>
          {dias.map(d => (
            <div className="day-block" key={d.idx}>
              <h3>DÍA {d.idx}</h3>

              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Hora</th><th>Clientes</th>
                      <th>Articulos/hora</th><th>Acumulado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.horas.map(h => (
                      <tr key={h.ch}>
                        <td>{h.ch}</td>
                        <td>{h.llecli}</td>
                        <td>{h.vendidos_hora}</td>
                        <td>{h.tartcc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="summary">
                <li>Clientes atendidos: <b>{d.cli_tot}</b></li>
                <li>Artículos vendidos: <b>{d.tartcc}</b></li>
                <li>Ingresos: <b>{f2(d.ingresos)} Bs</b></li>
                <li>Costos variables: <b>{f2(d.costo_var)} Bs</b></li>
                <li>Costos fijos: <b>{f2(Number(cf))} Bs</b></li>
                <li>Ganancia neta del día: <b>{f2(d.gneta)} Bs</b></li>
              </ul>
            </div>
          ))}

          <div className="summary">
            <h3>RESUMEN TOTAL ({ndias} día(s))</h3>
            <ul>
              <li>Artículos vendidos (total): <b>{totales.total_articulos}</b></li>
              <li>Clientes atendidos (total): <b>{totales.total_clientes}</b></li>
              <li>Ganancia neta total: <b>{f2(totales.total_ganancia)} Bs</b></li>
              <li>Ganancia neta promedio/día: <b>{f2(totales.prom_dia)} Bs/día</b></li>
            </ul>
          </div>
        </>
      )}
    </section>
  );
}
