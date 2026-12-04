SELECT i.id, i.titulo, i.estado, i.creado_por, i.created_at AS fecha,
       s.id AS solicitud_id, s.usuario_id, s.area_destino_id, s.asunto
FROM informes i JOIN solicitudes s ON s.id = i.solicitud_id
WHERE (%s OR s.usuario_id = %s OR (%s AND s.area_destino_id = %s))
  AND (%s::text IS NULL OR i.estado=%s)
  AND strpos(lower(concat_ws(' ',i.titulo,s.asunto)),lower(%s))>0
ORDER BY i.created_at DESC, i.id DESC LIMIT %s OFFSET %s
