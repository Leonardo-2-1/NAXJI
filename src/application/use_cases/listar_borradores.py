from src.application.use_cases.servicios_solicitud import ServiciosSolicitud, autorizar
from src.domain.entities.usuario_actual import UsuarioActual
from src.domain.value_objects.estados import Rol


class ListarBorradores:
    def __init__(self, servicios: ServiciosSolicitud):
        self.s = servicios

    def ejecutar(self, usuario: UsuarioActual, limite=20, desplazamiento=0, busqueda=""):
        autorizar(usuario, escritura=True)
        propietario = None if Rol.ADMINISTRADOR in usuario.roles else usuario.id
        return self.s.solicitudes.listar_borradores(propietario, limite, desplazamiento, busqueda.strip())
