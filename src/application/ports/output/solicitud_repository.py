from abc import ABC, abstractmethod
from typing import Optional
from uuid import UUID

from src.domain.entities.solicitud import Solicitud
from src.domain.entities.resumen_borrador import ResumenBorrador


class SolicitudRepository(ABC):

    @abstractmethod
    def guardar(self, solicitud: Solicitud) -> Solicitud:
        """Inserta/actualiza el agregado solicitudes + solicitud_valores conservando IDs."""
        pass

    @abstractmethod
    def obtener_por_id(self, solicitud_id: UUID) -> Optional[Solicitud]:
        pass

    @abstractmethod
    def listar_borradores(self, usuario_id: UUID | None, limite: int, desplazamiento: int,
                         busqueda: str = "") -> list[ResumenBorrador]:
        """Filtra por propietario antes de paginar; None solo lo entrega el caso administrativo."""
        pass
