SELECT s.id AS solicitud_id, s.usuario_id, s.asunto, s.estado AS estado_solicitud,
       i.id AS informe_id, i.titulo, i.estado AS estado_informe,
       greatest(s.updated_at, coalesce(i.updated_at, s.updated_at)) AS updated_at
FROM public.solicitudes s LEFT JOIN public.informes i ON i.solicitud_id=s.id
WHERE (%s::uuid IS NULL OR s.usuario_id=%s::uuid)
  AND s.estado IN ('BORRADOR','LISTA_PARA_GENERAR','GENERADA')
  AND (i.estado='BORRADOR' OR (i.id IS NULL AND s.estado IN ('BORRADOR','LISTA_PARA_GENERAR')))
  AND strpos(lower(concat_ws(' ',s.asunto,i.titulo)),lower(%s))>0
ORDER BY updated_at DESC,s.id DESC LIMIT %s OFFSET %s
