from typing import Optional
from copy import deepcopy
from uuid import UUID

from src.domain.entities.solicitud import Solicitud
from src.domain.entities.resumen_borrador import ResumenBorrador
from src.domain.value_objects.estado_solicitud import EstadoSolicitud
from src.domain.value_objects.estados import EstadoInforme
from src.application.ports.output.solicitud_repository import SolicitudRepository
from src.adapters.out.persistence.memoria import Memoria


class SolicitudRepositoryMemory(SolicitudRepository):

    def __init__(self, memoria: Memoria | None = None):
        self.memoria = memoria if memoria is not None else Memoria()

    def guardar(self, solicitud: Solicitud) -> Solicitud:
        with self.memoria.lock:
            self.memoria.solicitudes[solicitud.id] = deepcopy(solicitud)
            return deepcopy(solicitud)

    def obtener_por_id(self, solicitud_id: UUID) -> Optional[Solicitud]:
        with self.memoria.lock:
            return deepcopy(self.memoria.solicitudes.get(solicitud_id))

    def listar_borradores(self, usuario_id, limite, desplazamiento, busqueda=""):
        with self.memoria.lock:
            informes = {i.solicitud_id: i for i in self.memoria.informes.values()}
            items = []
            for s in self.memoria.solicitudes.values():
                if usuario_id is not None and s.usuario_id != usuario_id:
                    continue
                informe = informes.get(s.id)
                if s.estado not in {EstadoSolicitud.BORRADOR, EstadoSolicitud.LISTA_PARA_GENERAR,
                                    EstadoSolicitud.GENERADA}:
                    continue
                if informe and informe.estado != EstadoInforme.BORRADOR:
                    continue
                if not informe and s.estado == EstadoSolicitud.GENERADA:
                    continue
                if busqueda.lower() not in f"{s.asunto} {informe.titulo or '' if informe else ''}".lower():
                    continue
                items.append(ResumenBorrador(s.id, s.usuario_id, s.asunto, s.estado,
                    informe.id if informe else None, informe.titulo if informe else None,
                    informe.estado if informe else None,
                    max(s.updated_at, informe.updated_at) if informe else s.updated_at))
            items.sort(key=lambda i: (i.updated_at, str(i.solicitud_id)), reverse=True)
            return deepcopy(items[desplazamiento:desplazamiento+limite])
