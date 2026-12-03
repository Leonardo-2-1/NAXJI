import { useEffect, useState } from "react";
import api, { mensajeError } from "./api";

// Cada resultado pertenece a su ruta, filtros y recarga. Una respuesta tardía no
// puede sustituir otro informe ni conservar contenido tras un cambio de página.
export function useConsulta(ruta, parametros = {}, recarga = 0) {
  const filtros = JSON.stringify(parametros);
  const clave = `${ruta}:${filtros}:${recarga}`;
  const [resultado, setResultado] = useState(null);
  useEffect(() => {
    if (!ruta) return;
    const controller = new AbortController();
    let vigente = true;
    api.get(ruta, { params: JSON.parse(filtros), signal: controller.signal })
      .then(({ data }) => { if (vigente) setResultado({ clave, datos: data }); })
      .catch(error => {
        if (vigente) setResultado({ clave, error: mensajeError(error, "No se pudo cargar la información. Vuelve a intentarlo.") });
      });
    return () => { vigente = false; controller.abort(); };
  }, [ruta, filtros, clave]);
  const actual = resultado?.clave === clave;
  return { datos: actual ? resultado.datos : null, error: actual ? resultado.error : null,
    cargando: Boolean(ruta) && !actual };
}
