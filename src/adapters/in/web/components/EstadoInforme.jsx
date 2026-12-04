const etiquetas = { BORRADOR: "Borrador", EN_REVISION: "En revisión", APROBADO: "Aprobado",
  RECHAZADO: "Rechazado", OBSERVADO: "Observado", ARCHIVADO: "Archivado", NO_REGISTRADO: "Sin decisión" };

export default function EstadoInforme({ estado }) {
  return <span className={`gestion-estado gestion-estado--${(estado || "BORRADOR").toLowerCase()}`}>
    <span aria-hidden="true" className="gestion-estado-punto" />{etiquetas[estado] || estado || "Borrador"}
  </span>;
}
