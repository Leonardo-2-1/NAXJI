from dataclasses import replace

from src.application.ports.input.solicitud_use_case import DatosSolicitud
from src.domain.value_objects.estados import EstadoInforme
from src.infrastructure.auth.mock import usuarios_demo
from tests.test_casos_uso import preparar


def test_listado_no_revela_solicitudes_ajenas_y_admin_puede_continuar(client, deps):
    usuarios = usuarios_demo()
    propio = deps.crear_solicitud.ejecutar(usuarios['demo-funcionario'], DatosSolicitud('Parque municipal'))
    ajeno = deps.crear_solicitud.ejecutar(usuarios['demo-otro'], DatosSolicitud('Otro propietario'))
    r = client.get('/solicitudes')
    assert r.status_code == 200
    assert [s['solicitud_id'] for s in r.json()] == [str(propio.id)]
    assert r.json()[0]['informe_id'] is None
    assert client.get('/solicitudes', headers={'Authorization': 'Bearer demo-revisor-pmv3'}).status_code == 403
    assert client.get('/solicitudes', headers={'Authorization': 'Bearer demo-aprobador'}).status_code == 403
    admin = client.get('/solicitudes', headers={'Authorization': 'Bearer demo-admin'}).json()
    assert {s['solicitud_id'] for s in admin} == {str(propio.id), str(ajeno.id)}
    assert client.get('/solicitudes', headers={'Authorization': ''}).status_code == 401


def test_solicitud_parcial_y_borrador_generado_se_recuperan_sin_crear_otro(client, deps, usuario):
    lista = preparar(deps, usuario)
    primer = client.get('/solicitudes').json()[0]
    assert primer['estado_solicitud'] == 'LISTA_PARA_GENERAR'
    assert primer['informe_id'] is None
    informe = deps.generar_borrador.ejecutar(lista.id, usuario)
    segundo = client.get('/solicitudes').json()[0]
    assert segundo['solicitud_id'] == str(lista.id)
    assert segundo['informe_id'] == str(informe.id)
    assert segundo['estado_solicitud'] == 'GENERADA'
    antes = len(deps.memoria.solicitudes), len(deps.memoria.informes)
    assert client.get(f'/solicitudes/{lista.id}').status_code == 200
    assert client.get(f'/solicitudes/{lista.id}/informe').json()['informe_id'] == str(informe.id)
    assert antes == (len(deps.memoria.solicitudes), len(deps.memoria.informes))
    for estado in [EstadoInforme.EN_REVISION, EstadoInforme.APROBADO, EstadoInforme.RECHAZADO]:
        informe.estado = estado
        deps.informes.guardar(informe)
        assert client.get('/solicitudes').json() == []


def test_busqueda_y_permisos_se_aplican_antes_de_paginar(client, deps, usuario):
    ajeno = usuarios_demo()['demo-otro']
    for i in range(5):
        deps.crear_solicitud.ejecutar(usuario if i % 2 == 0 else ajeno, DatosSolicitud(f'Parque {i}'))
    pagina1 = client.get('/solicitudes?limite=2&busqueda=parque').json()
    pagina2 = client.get('/solicitudes?limite=2&desplazamiento=2&busqueda=parque').json()
    assert len(pagina1) == 2 and len(pagina2) == 1
    assert {s['usuario_id'] for s in pagina1 + pagina2} == {str(usuario.id)}
    assert len({s['solicitud_id'] for s in pagina1 + pagina2}) == 3
    assert client.get('/solicitudes?busqueda=%25').json() == []
    assert client.get('/solicitudes?busqueda=NoExiste').json() == []
    assert client.get('/solicitudes?limite=51').status_code == 422
    assert client.get('/solicitudes?desplazamiento=-1').status_code == 422
    # Un rol combinado conserva sus facultades de elaboracion, como solicito el usuario.
    combinado = replace(usuario, roles=usuario.roles | usuarios_demo()['demo-revisor-pmv3'].roles)
    assert len(deps.listar_borradores.ejecutar(combinado)) == 3
