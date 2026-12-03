import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api, { mensajeError } from "../services/api";
import { obtenerUsuarioGuardado, rolesUsuario } from "../services/authService";
import { useConsulta } from "../services/useConsulta";
import { useCambiosSinGuardar } from "../services/useCambiosSinGuardar";
import FuentesInforme from "../components/FuentesInforme";
import EncabezadoDocumento from "../components/EncabezadoDocumento";
import EstadoInforme from "../components/EstadoInforme";
import "../styles/gestionInformes.css";
import "../styles/revision.css";

const fecha = valor => valor ? new Date(valor).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" }) : "Fecha no registrada";
const estados = [["", "Todos los estados"], ["EN_REVISION", "En revisión"], ["BORRADOR", "Borradores"], ["APROBADO", "Aprobados"], ["RECHAZADO", "Rechazados"], ["OBSERVADO", "Observados"], ["ARCHIVADO", "Archivados"]];
const acciones = { CREAR_VERSION: "Nueva versión guardada", ENVIAR_REVISION: "Enviado a revisión", EDITAR_REVISION: "Contenido revisado", APROBADO: "Informe aprobado", RECHAZADO: "Informe rechazado", EXPORTAR: "Versión exportada" };

export default function RevisionInformes() {
  const [parametros, setParametros] = useSearchParams();
  const usuario = obtenerUsuarioGuardado(), roles = rolesUsuario(usuario);
  const [busqueda, setBusqueda] = useState("");
  const [filtros, setFiltros] = useState({ estado: roles.includes("REVISOR") ? "EN_REVISION" : "", busqueda: "", pagina: 0 });
  const [recarga, setRecarga] = useState(0), [mensaje, setMensaje] = useState("");
  const [bloqueada, setBloqueada] = useState(false);
  const id = parametros.get("informe");
  const bandeja = useConsulta("/revision/informes", { limite: 21, desplazamiento: filtros.pagina * 20,
    ...(filtros.estado ? { estado: filtros.estado } : {}), busqueda: filtros.busqueda }, recarga);
  const detalle = useConsulta(id ? `/revision/informes/${encodeURIComponent(id)}` : null, {}, recarga);
  const lista = bandeja.datos?.slice(0, 20) || [];
  function actualizar(aviso = "") { setMensaje(aviso); setRecarga(n => n + 1); }

  return <div className="gestion-pagina revision-pagina">
    <header className="gestion-cabecera"><div><p className="gestion-eyebrow">CONTROL Y SEGUIMIENTO</p><h1>Revisión e historial</h1><p>Lee el informe, contrasta su respaldo y registra tu decisión.</p></div>
      {(roles.includes("FUNCIONARIO") || roles.includes("ADMINISTRADOR")) && <Link className="gestion-boton" to="/borradores">Continuar un borrador <span aria-hidden="true">↗</span></Link>}</header>
    {mensaje && <p className="gestion-exito" role="status">✓ {mensaje}</p>}
    <div className="revision-espacio">
      <aside className="gestion-panel revision-bandeja" aria-label="Informes accesibles">
        <div className="gestion-panel-cabecera"><div><h2>Bandeja de informes</h2><p>Solo los informes que puedes consultar.</p></div><button className="gestion-boton gestion-boton--compacto" disabled={bandeja.cargando || bloqueada} onClick={() => actualizar()}>Actualizar</button></div>
        <form className="revision-filtros" role="search" onSubmit={event => { event.preventDefault(); setFiltros(prev => ({ ...prev, busqueda: busqueda.trim(), pagina: 0 })); }}>
          <label htmlFor="revision-buscar">Buscar por título o asunto</label><div className="gestion-busqueda-fila"><input id="revision-buscar" type="search" maxLength={200} placeholder="Encuentra un informe…" value={busqueda} onChange={event => setBusqueda(event.target.value)} /><button className="gestion-boton" type="submit">Buscar</button></div>
          <label htmlFor="revision-estado">Estado</label><select id="revision-estado" value={filtros.estado} onChange={event => setFiltros(prev => ({ ...prev, estado: event.target.value, pagina: 0 }))}>{estados.map(([valor, etiqueta]) => <option key={valor} value={valor}>{etiqueta}</option>)}</select>
        </form>
        {bandeja.cargando && <p className="gestion-cargando" role="status">Cargando informes…</p>}
        {bandeja.error && <div className="gestion-error" role="alert"><p>{bandeja.error}</p><button className="gestion-boton" onClick={() => actualizar()}>Volver a intentar</button></div>}
        {!bandeja.cargando && !bandeja.error && !lista.length && <div className="gestion-vacio"><span aria-hidden="true">✓</span><h3>No hay informes con estos filtros</h3><p>Prueba otro estado o busca por una palabra del asunto.</p><button className="gestion-boton" onClick={() => { setBusqueda(""); setFiltros({ estado: "", busqueda: "", pagina: 0 }); }}>Ver todos los autorizados</button></div>}
        {!bandeja.cargando && !bandeja.error && <ul className="revision-lista">{lista.map(item => <li key={item.id}><button className={`revision-informe ${id === item.id ? "revision-informe--activo" : ""}`} aria-current={id === item.id ? "true" : undefined} disabled={bloqueada} onClick={() => { setMensaje(""); setParametros({ informe: item.id }); }}>
          <EstadoInforme estado={item.estado} /><strong>{item.titulo || item.asunto || "Informe sin título"}</strong><span className="gestion-meta">{fecha(item.fecha)}</span><span className="revision-informe-abrir">{id === item.id ? "Informe abierto" : "Abrir informe →"}</span></button></li>)}</ul>}
        <nav className="gestion-paginacion" aria-label="Páginas de informes"><button className="gestion-boton" disabled={!filtros.pagina || bandeja.cargando} onClick={() => setFiltros(prev => ({ ...prev, pagina: prev.pagina - 1 }))}>Anterior</button><span>{filtros.pagina + 1}</span><button className="gestion-boton" disabled={!bandeja.datos || bandeja.datos.length <= 20 || bandeja.cargando || Boolean(bandeja.error)} onClick={() => setFiltros(prev => ({ ...prev, pagina: prev.pagina + 1 }))}>Siguiente</button></nav>
        {bloqueada && <p className="revision-ayuda">Guarda o descarta tus cambios antes de abrir otro informe.</p>}
      </aside>
      <div className="revision-detalle" aria-busy={detalle.cargando}>
        {!id && <div className="gestion-panel gestion-vacio revision-bienvenida"><span className="gestion-vacio-icono" aria-hidden="true">▤</span><p className="gestion-eyebrow">TU ESPACIO DE REVISIÓN</p><h2>Selecciona un informe para empezar</h2><p>Consulta sus versiones, revisa las fuentes y sigue cada cambio desde aquí.</p><ol><li><span>1</span> Lee el documento</li><li><span>2</span> Contrasta el respaldo</li><li><span>3</span> Registra la decisión</li></ol></div>}
        {detalle.cargando && <div className="gestion-panel gestion-vacio" role="status"><span className="gestion-spinner" aria-hidden="true" />Abriendo el informe…</div>}
        {detalle.error && <div className="gestion-error" role="alert"><h2>No pudimos abrir este informe</h2><p>{detalle.error}</p><button className="gestion-boton" onClick={() => actualizar()}>Volver a intentar</button></div>}
        {detalle.datos && <DetalleRevision key={`${id}:${recarga}`} historial={detalle.datos} usuario={usuario} onActualizar={actualizar} onBloquear={setBloqueada} />}
      </div>
    </div>
    {roles.includes("ADMINISTRADOR") && <Auditoria />}
  </div>;
}

function DetalleRevision({ historial, usuario, onActualizar, onBloquear }) {
  const roles = rolesUsuario(usuario), ultima = historial.versiones.at(-1);
  const [numero, setNumero] = useState(ultima?.numero_version), [pestana, setPestana] = useState("documento");
  const [editando, setEditando] = useState(false), [contenido, setContenido] = useState({});
  const [motivo, setMotivo] = useState(""), [comprobaciones, setComprobaciones] = useState({});
  const [operacion, setOperacion] = useState(""), [error, setError] = useState("");
  const enCurso = useRef(false);
  const version = historial.versiones.find(v => v.numero_version === numero);
  const revisor = roles.includes("REVISOR") && usuario?.area_id != null && usuario.area_id === historial.area_destino_id && usuario.id !== historial.creado_por && usuario.id !== historial.propietario_id;
  const editable = revisor && historial.estado === "EN_REVISION" && version === ultima;
  const elaborador = (roles.includes("FUNCIONARIO") && usuario.id === historial.propietario_id) || roles.includes("ADMINISTRADOR");
  const advertencias = version?.advertencias || [], seccionesAdvertidas = [...new Set(advertencias.map(a => a.seccion))];
  const completadas = seccionesAdvertidas.filter(s => comprobaciones[s]?.trim()).length, sinAcceso = seccionesAdvertidas.includes("fuentes");
  const hayCambios = Boolean(version && version.secciones.some(s => (contenido[s.clave] ?? version.contenido[s.clave] ?? "") !== (version.contenido[s.clave] ?? "")));
  const ocupado = Boolean(operacion);
  useEffect(() => { onBloquear(hayCambios || ocupado); return () => onBloquear(false); }, [hayCambios, ocupado, onBloquear]);
  useCambiosSinGuardar(hayCambios);
  async function ejecutar(nombre, tarea) {
    if (enCurso.current) return;
    enCurso.current = true; setOperacion(nombre); setError("");
    try { await tarea(); } catch (fallo) { setError(mensajeError(fallo, "No se pudo completar la operación. Tus cambios siguen aquí.")); } finally { enCurso.current = false; setOperacion(""); }
  }
  async function cambiar(accion, datos, aviso) {
    await ejecutar(accion, async () => { await api.post(`/revision/informes/${historial.informe_id}/${accion}`, { numero_version: ultima.numero_version, ...datos }); onActualizar(aviso); });
  }
  async function descargar(formato) {
    await ejecutar(formato, async () => {
      const { data } = await api.get(`/revision/informes/${historial.informe_id}/versiones/${numero}/exportar`, { params: { formato }, responseType: "blob" });
      const url = URL.createObjectURL(new Blob([data])), enlace = document.createElement("a"); enlace.href = url; enlace.download = `NAXJI-v${numero}.${formato}`; enlace.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
  const pestanas = [["documento", "Documento"], ["respaldo", "Respaldo y comprobación"], ["historial", "Historial"]];
  function tecladoPestanas(event, indice) {
    const destino = { ArrowRight: (indice + 1) % 3, ArrowLeft: (indice + 2) % 3, Home: 0, End: 2 }[event.key];
    if (destino === undefined) return;
    event.preventDefault(); setPestana(pestanas[destino][0]); event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[destino].focus();
  }
  if (!version) return <div className="gestion-panel gestion-vacio"><h2>Este informe no tiene versiones disponibles</h2></div>;

  return <>
    <section className="gestion-panel revision-documento-cabecera" aria-label="Versiones guardadas"><div className="revision-titulo"><EstadoInforme estado={historial.estado} /><h2>{historial.titulo || "Informe sin título"}</h2><p className="gestion-meta">Última versión: {ultima.numero_version} · {fecha(ultima.fecha)}</p></div>
      <div className="revision-selector"><label htmlFor="revision-version">Versión que estás consultando</label><select id="revision-version" disabled={ocupado || hayCambios} value={numero} onChange={event => { setNumero(Number(event.target.value)); setContenido({}); setComprobaciones({}); setMotivo(""); setEditando(false); setError(""); }}>{historial.versiones.map(v => <option key={v.id} value={v.numero_version}>Versión {v.numero_version}{v === ultima ? " · última" : " · anterior"} · {fecha(v.fecha)}</option>)}</select></div></section>
    {error && <div className="gestion-error" role="alert"><p>{error}</p><button className="gestion-boton" onClick={() => setError("")}>Cerrar aviso</button></div>}
    {version !== ultima && <p className="gestion-aviso">Estás consultando una versión anterior. Selecciona la última versión para revisar o decidir.</p>}
    <div className="revision-trabajo">
      <section className="gestion-panel revision-documento" aria-label="Contenido del informe">
        <div className="revision-pestanas" role="tablist" aria-label="Vistas del informe">{pestanas.map(([clave, etiqueta], indice) => <button key={clave} id={`tab-${clave}`} role="tab" aria-selected={pestana === clave} aria-controls={`panel-${clave}`} tabIndex={pestana === clave ? 0 : -1} onKeyDown={event => tecladoPestanas(event, indice)} onClick={() => setPestana(clave)}>{etiqueta}{clave === "respaldo" && seccionesAdvertidas.length > 0 && <span className="revision-contador">{seccionesAdvertidas.length}</span>}</button>)}</div>
        <div role="tabpanel" id="panel-documento" aria-labelledby="tab-documento" hidden={pestana !== "documento"}>
          <div className="revision-documento-herramientas"><div><h3>{editando ? "Edita la versión en revisión" : "Lectura del documento"}</h3><p>{editando ? "Los cambios se guardarán en una nueva versión." : "El contenido corresponde a la versión guardada seleccionada."}</p></div>{editable && !editando && <button className="gestion-boton" disabled={ocupado} onClick={() => setEditando(true)}>Editar contenido</button>}</div>
          <details className="revision-administrativos"><summary>Datos administrativos del documento</summary><EncabezadoDocumento encabezado={version.contenido.encabezado} /></details>
          <div className="revision-hoja">{version.secciones.map((s, indice) => <section className="revision-seccion" key={s.clave}>
            <div className="revision-seccion-titulo"><span aria-hidden="true">{String(indice + 1).padStart(2, "0")}</span><h3><label htmlFor={editando ? `revision-${s.clave}` : undefined}>{s.titulo}</label></h3></div>
            {editable && editando ? <textarea id={`revision-${s.clave}`} rows={8} disabled={ocupado} value={contenido[s.clave] ?? version.contenido[s.clave] ?? ""} onChange={event => setContenido(prev => ({ ...prev, [s.clave]: event.target.value }))} /> : <p className="revision-texto">{version.contenido[s.clave] || "Esta sección no tiene contenido guardado."}</p>}
            {advertencias.some(a => a.seccion === s.clave) && <details className="revision-alerta-seccion"><summary>Aspectos por comprobar</summary>{advertencias.filter(a => a.seccion === s.clave).map((a, n) => <p key={n}>{a.motivo}</p>)}</details>}
          </section>)}</div>
          {editable && editando && <div className="revision-guardar"><p aria-live="polite">{hayCambios ? "Tienes cambios sin guardar." : "Aún no has modificado el contenido."}</p><div className="gestion-acciones"><button className="gestion-boton" disabled={ocupado} onClick={() => { setContenido({}); setEditando(false); }}>Descartar cambios</button><button className="gestion-boton gestion-boton--principal" disabled={!hayCambios || ocupado} onClick={() => cambiar("editar", { contenido: Object.fromEntries(version.secciones.map(s => [s.clave, contenido[s.clave] ?? version.contenido[s.clave] ?? ""])) }, "Nueva versión de revisión guardada.")}>{operacion === "editar" ? "Guardando…" : "Guardar nueva versión de revisión"}</button></div></div>}
        </div>
        <div role="tabpanel" id="panel-respaldo" aria-labelledby="tab-respaldo" hidden={pestana !== "respaldo"}>
          <div className="revision-panel-intro"><h3>Fuentes y comprobación humana</h3><p>Las advertencias orientan la revisión; no verifican automáticamente los hechos ni la validez del documento.</p></div><FuentesInforme sustento={version.sustento} />
          <fieldset className="revision-comprobaciones" disabled={ocupado}><legend>{editable ? "Registra qué comprobaste" : "Aspectos de esta versión por comprobar"}</legend>
            {!seccionesAdvertidas.length && <p>No hay advertencias registradas para esta versión. La decisión sigue requiriendo revisión humana.</p>}
            {seccionesAdvertidas.map((clave, indice) => <div className="revision-comprobacion" key={clave}><div><span className={`revision-check ${comprobaciones[clave]?.trim() ? "revision-check--listo" : ""}`} aria-hidden="true">{comprobaciones[clave]?.trim() ? "✓" : indice + 1}</span><h4>{version.secciones.find(s => s.clave === clave)?.titulo || "Acceso a las fuentes"}</h4></div>
              {advertencias.filter(a => a.seccion === clave).map((a, n) => <p key={n}>{a.motivo}</p>)}
              {editable && <><label htmlFor={`comprobacion-${clave}`}>Justificación de {version.secciones.find(s => s.clave === clave)?.titulo || "fuentes"}</label><textarea id={`comprobacion-${clave}`} rows={3} maxLength={2000} placeholder="Describe qué datos o fuentes contrastaste y el resultado." value={comprobaciones[clave] || ""} onChange={event => setComprobaciones(prev => ({ ...prev, [clave]: event.target.value }))} /></>}
            </div>)}
          </fieldset>
        </div>
        <div role="tabpanel" id="panel-historial" aria-labelledby="tab-historial" hidden={pestana !== "historial"}>
          <div className="revision-panel-intro"><h3>Registro de revisión</h3><p>Las versiones anteriores permanecen disponibles en el selector superior.</p></div>
          <ol className="revision-timeline">{historial.eventos.map(e => <li key={e.id}><span className="revision-timeline-punto" aria-hidden="true" /><div><strong>{acciones[e.accion] || e.accion}</strong><p className="gestion-meta">{fecha(e.fecha)} · {e.usuario_id === usuario?.id ? "Tú" : "Usuario registrado"}</p>{e.detalle?.motivo && <p>{e.detalle.motivo}</p>}{e.detalle?.comprobaciones && <details><summary>Comprobaciones registradas</summary>{Object.entries(e.detalle.comprobaciones).map(([clave, texto]) => <p key={clave}><strong>{version.secciones.find(s => s.clave === clave)?.titulo || clave}: </strong>{texto}</p>)}</details>}</div></li>)}</ol>
          {!historial.eventos.length && <p className="gestion-vacio">Aún no hay eventos de revisión registrados.</p>}
          <details className="revision-datos-registro"><summary>Información del registro</summary><p>Autor: {version.autor_id || "no registrado"}</p><p>Fecha: {fecha(version.fecha)}</p><p>Informe: {historial.informe_id}</p></details>
        </div>
      </section>
      <aside className="gestion-panel revision-decision" aria-label="Acciones de la versión">
        <p className="gestion-eyebrow">VERSIÓN {version.numero_version}</p><h3>{editable ? "Tu revisión" : "Seguimiento"}</h3><EstadoInforme estado={version.estado} />
        {editable ? <>
          <div className="revision-progreso"><div><strong>{completadas} de {seccionesAdvertidas.length}</strong><span>secciones justificadas</span></div><progress aria-label="Secciones justificadas" value={completadas} max={Math.max(seccionesAdvertidas.length, 1)} /><button className="gestion-boton gestion-boton--texto" onClick={() => setPestana("respaldo")}>Revisar respaldo →</button></div>
          {sinAcceso && <p className="revision-aviso-bloqueo" role="alert">Hay fuentes sin acceso. No puedes aprobar hasta poder consultarlas.</p>}
          <label htmlFor="revision-motivo">Motivo de la decisión</label><textarea id="revision-motivo" rows={4} disabled={ocupado} maxLength={4000} placeholder="Explica por qué apruebas o rechazas esta versión." value={motivo} onChange={event => setMotivo(event.target.value)} />
          {(hayCambios || editando) && <p className="revision-ayuda">Guarda o descarta la edición antes de decidir.</p>}{!motivo.trim() && <p className="revision-ayuda">Escribe el motivo para habilitar una decisión.</p>}{completadas < seccionesAdvertidas.length && <p className="revision-ayuda">Para aprobar, justifica cada sección en Respaldo y comprobación.</p>}
          <div className="revision-decision-botones"><button className="gestion-boton gestion-boton--principal" disabled={ocupado || editando || hayCambios || !motivo.trim() || completadas !== seccionesAdvertidas.length || sinAcceso} onClick={() => cambiar("decidir", { decision: "APROBADO", motivo, comprobaciones }, "Versión aprobada. Ya puedes descargar el informe.")}>{operacion === "decidir" ? "Registrando…" : "Aprobar versión guardada"}</button><button className="gestion-boton gestion-boton--peligro" disabled={ocupado || editando || hayCambios || !motivo.trim()} onClick={() => cambiar("decidir", { decision: "RECHAZADO", motivo, comprobaciones: {} }, "Rechazo registrado con su motivo.")}>Rechazar versión guardada</button></div>
        </> : <p className="revision-ayuda">{historial.estado === "EN_REVISION" ? "La decisión corresponde a un revisor del área de destino distinto del autor." : historial.estado === "BORRADOR" ? "El informe sigue en elaboración. Su autor o un administrador puede continuarlo y enviarlo a revisión." : "Consulta el contenido y el registro de la decisión guardada."}</p>}
        {historial.estado === "BORRADOR" && elaborador && <div className="revision-decision-botones">{historial.solicitud_id && <Link className="gestion-boton" to={`/nuevo-informe?${new URLSearchParams({ solicitud: historial.solicitud_id, informe: historial.informe_id })}`}>Continuar elaboración</Link>}<button className="gestion-boton gestion-boton--principal" disabled={ocupado} onClick={() => cambiar("enviar", {}, "Informe enviado a revisión.")}>{operacion === "enviar" ? "Enviando…" : "Enviar última versión a revisión"}</button></div>}
        {version.estado === "APROBADO" && <div className="revision-descargas"><h4>Descargar versión aprobada</h4>{["docx", "pdf"].map(formato => <button key={formato} className="gestion-boton" disabled={ocupado} onClick={() => descargar(formato)}>{operacion === formato ? "Descargando…" : `Descargar ${formato.toUpperCase()} aprobado`}</button>)}</div>}
        <p className="revision-pie-decision">Cada edición y decisión queda en el historial del informe.</p>
      </aside>
    </div>
  </>;
}

function Auditoria() {
  const [pagina, setPagina] = useState(0), [visible, setVisible] = useState(false), [recarga, setRecarga] = useState(0);
  const { datos, error, cargando } = useConsulta(visible ? "/auditoria" : null, { limite: 51, desplazamiento: pagina * 50 }, recarga);
  return <section className="gestion-panel revision-auditoria" aria-label="Auditoría"><div className="gestion-panel-cabecera"><div><p className="gestion-eyebrow">ADMINISTRACIÓN</p><h2>Auditoría</h2><p>Consulta las acciones registradas y quién las realizó.</p></div><button className="gestion-boton" disabled={cargando} onClick={() => { setVisible(true); setRecarga(n => n + 1); }}>Consultar auditoría</button></div>
    {cargando && <p className="gestion-cargando" role="status">Cargando auditoría…</p>}{error && <p className="gestion-error" role="alert">{error}</p>}
    {datos && <><div className="revision-tabla" tabIndex={0} aria-label="Eventos de auditoría"><table><thead><tr><th>Usuario</th><th>Acción</th><th>Informe</th><th>Fecha y hora</th></tr></thead><tbody>{datos.slice(0, 50).map(e => <tr key={e.id}><td>{e.usuario_id || "no registrado"}</td><td>{acciones[e.accion] || e.accion}</td><td>{e.informe_id}</td><td>{fecha(e.fecha)}</td></tr>)}</tbody></table></div>{!datos.length && <p className="gestion-vacio">No hay eventos en esta página.</p>}</>}
    {visible && <nav className="gestion-paginacion" aria-label="Páginas de auditoría"><button className="gestion-boton" disabled={!pagina || cargando} onClick={() => setPagina(n => n - 1)}>Eventos anteriores</button><span>Página {pagina + 1}</span><button className="gestion-boton" disabled={!datos || datos.length <= 50 || cargando} onClick={() => setPagina(n => n + 1)}>Más eventos</button></nav>}
  </section>;
}
