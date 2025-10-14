import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      {/* título más grande */}
      <h1 className="page-title page-title-xl">Simuladores</h1>
      <p className="muted">
        Selecciona un módulo y ajusta los parámetros para simular diferentes escenarios.
      </p>

      {/* 2 columnas fijas => 2x2 */}
      <div className="grid grid-2x2">
        <Link className="card card-lg" to="/inventario-azucar">
          <div className="card-badge accent" title="Inventario">
            🧂
          </div>
          <h3>Inventario de Azúcar</h3>
          <p>Simule el comportamiento del inventario a lo largo del tiempo, el costo, ganancia neta y demanda insatisfecha.</p>
        </Link>

        <Link className="card card-lg" to="/juego-siete">
          <div className="card-badge cream" title="Juego del 7">
            🎲
          </div>
          <h3>Juego de Dados</h3>
          <p>La casa gana excepto si el jugador saca 7. Simule si este juego es rentable.</p>
        </Link>

        <Link className="card card-lg" to="/granja-huevos">
          <div className="card-badge blue1" title="Granja">
            🥚
          </div>
          <h3>Granja de Huevos y Pollitos</h3>
          <p>Determinar el ingreso promedio y ganancia neta del granjero. Además de cuántos huevos y pollos vende</p>
        </Link>

        <Link className="card card-lg" to="/tienda-horas">
          <div className="card-badge blue2" title="Tienda por Horas">
            🛒
          </div>
          <h3>Tienda</h3>
          <p>Simule clientes por hora y compra por cliente. Además de si el negocio es rentable teniendo en cuenta costos e ingresos.</p>
        </Link>

        <Link className="card card-lg" to="/deposito-plazo">
          <div className="card-badge accent" title="Plazo Fijo">💰</div>
          <h3>Depósito a Plazo Fijo</h3>
          <p>Simule su ganancia neta de un depósito a plazo fijo, según interés personalizado o por tramos</p>
        </Link>

      </div>
    </section>
  );
}
