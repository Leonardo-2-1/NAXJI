from datetime import datetime
from uuid import UUID

from .base import ResponseModel
from src.domain.value_objects.estado_solicitud import EstadoSolicitud
from src.domain.value_objects.estados import EstadoInforme


class BorradorResponse(ResponseModel):
    solicitud_id: UUID
    usuario_id: UUID
    asunto: str
    estado_solicitud: EstadoSolicitud
    informe_id: UUID | None
    titulo: str | None
    estado_informe: EstadoInforme | None
    updated_at: datetime
