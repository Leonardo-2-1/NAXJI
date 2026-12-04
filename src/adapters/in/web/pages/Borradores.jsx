import { useState } from "react";
import { Link } from "react-router-dom";
import { obtenerUsuarioGuardado, puedeElaborar, rolesUsuario } from "../services/authService";
import { useConsulta } from "../services/useConsulta";
import "../styles/gestionInformes.css";

const fecha = valor => new Date(valor).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" });

export default function Borradores() {
  const permitido = puedeElaborar();
  const usuario = obtenerUsuarioGuardado();
  const administrador = rolesUsuario(usuario).includes("ADMINISTRADOR");
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("");
  const [pagina, setPagina] = useState(0);
  const [recarga, setRecarga] = useState(0);
  const { datos, error, cargando } = useConsulta(permitido ? "/solicitudes" : null,
    { limite: 21, desplazamiento: pagina * 20, busqueda: filtro }, recarga);
  const items = datos?.slice(0, 20) || [];

  return <div className="gestion-pagina borradores-pagina">
    <header className="gestion-cabecera">
      <div><p className="gestion-eyebrow">ELABORACIÓN DE INFORMES</p><h1>Continúa donde lo dejaste</h1>
        <p>{administrador ? "Consulta los borradores autorizados y retoma su elaboración." : "Tus solicitudes y borradores guardados, en un solo lugar."}</p></div>
      {permitido && <Link className="gestion-boton gestion-boton--principal" to="/nuevo-informe">+ Nuevo informe</Link>}
    </header>
    {!permitido ? <div className="gestion-vacio"><h2>Este espacio es para elaborar informes</h2>
      <p>Consulta los informes de tu área desde la bandeja de revisión.</p><Link className="gestion-boton" to="/revision">Ir a revisión</Link></div> : <>
      <div className="gestion-aviso"><span aria-hidden="true">↗</span><p><strong>Retoma el contenido que ya guardaste.</strong> Continuar abre la misma solicitud y sus versiones. Los informes enviados a revisión se consultan en <Link to="/revision">Revisión e historial</Link>.</p></div>
      <section className="gestion-panel" aria-label="Borradores guardados">
        <div className="gestion-panel-cabecera"><div><h2>Borradores guardados</h2><p>Ordenados por su última actualización.</p></div>
          <button className="gestion-boton" type="button" disabled={cargando} onClick={() => setRecarga(n => n + 1)}>Actualizar</button></div>
        <form className="gestion-busqueda" role="search" onSubmit={event => { event.preventDefault(); setPagina(0); setFiltro(busqueda.trim()); }}>
          <label htmlFor="borradores-buscar">Buscar por asunto o título</label>
          <div><input id="borradores-buscar" type="search" maxLength={200} value={busqueda} onChange={event => setBusqueda(event.target.value)} placeholder="Por ejemplo, inspección ambiental" />
            <button className="gestion-boton" type="submit">Buscar</button>
            {filtro && <button className="gestion-boton gestion-boton--texto" type="button" onClick={() => { setBusqueda(""); setFiltro(""); setPagina(0); }}>Limpiar</button>}</div>
        </form>
        {cargando && <div className="gestion-vacio" role="status"><span className="gestion-spinner" aria-hidden="true" />Cargando tus borradores…</div>}
        {error && <div className="gestion-error" role="alert"><p>{error}</p><button className="gestion-boton" onClick={() => setRecarga(n => n + 1)}>Volver a intentar</button></div>}
        {!cargando && !error && !items.length && <div className="gestion-vacio"><span className="gestion-vacio-icono" aria-hidden="true">▤</span>
          <h3>{filtro ? "No encontramos borradores con esa búsqueda" : "No hay borradores pendientes en esta página"}</h3>
          <p>{filtro ? "Prueba con otra palabra del asunto o del título." : "Aquí aparecerán tus solicitudes guardadas y los informes que aún puedes elaborar."}</p>
          {!filtro && <Link className="gestion-boton" to="/nuevo-informe">Crear un informe</Link>}</div>}
        {!cargando && !error && items.length > 0 && <ul className="borradores-lista">{items.map(item => {
          const etapa = item.informe_id ? "Borrador generado" : item.estado_solicitud === "LISTA_PARA_GENERAR" ? "Listo para generar" : "Solicitud guardada";
          const parametros = new URLSearchParams({ solicitud: item.solicitud_id });
          if (item.informe_id) parametros.set("informe", item.informe_id);
          return <li key={item.solicitud_id} className="borrador-fila"><span className="borrador-icono" aria-hidden="true">▤</span>
            <div className="borrador-datos"><span className="borrador-etapa">{etapa}</span><h3>{item.titulo || item.asunto}</h3>
              {item.titulo && <p>{item.asunto}</p>}<p className="gestion-meta">Actualizado {fecha(item.updated_at)}{administrador && ` · ${item.usuario_id === usuario?.id ? "Creado por ti" : "De otro usuario"}`}</p></div>
            <Link className="gestion-boton gestion-boton--principal" to={`/nuevo-informe?${parametros}`}>Continuar elaboración <span aria-hidden="true">→</span></Link></li>;
        })}</ul>}
        <nav className="gestion-paginacion" aria-label="Páginas de borradores">
          <button className="gestion-boton" disabled={!pagina || cargando} onClick={() => setPagina(n => n - 1)}>Anterior</button>
          <span>Página {pagina + 1}</span><button className="gestion-boton" disabled={!datos || datos.length <= 20 || cargando || Boolean(error)} onClick={() => setPagina(n => n + 1)}>Siguiente</button>
        </nav>
      </section>
    </>}
  </div>;
}
