from hashlib import sha256

from scripts.auditar_cierre_estatico import clasificar_cambios


def test_excepcion_solo_acepta_el_contenido_revisado_y_conserva_el_bloqueo_por_defecto(tmp_path):
    nombre = 'src/application/use_cases/revision_informes.py'
    archivo = tmp_path / nombre
    archivo.parent.mkdir(parents=True)
    texto = 'def decidir():\n    return "Regla original"\n'
    archivo.write_text(texto, encoding='utf-8')
    huella = sha256(texto.encode()).hexdigest()
    assert clasificar_cambios([nombre], {}, tmp_path) == ([], [nombre])
    assert clasificar_cambios([nombre], {nombre: huella}, tmp_path) == ([nombre], [])
    archivo.write_bytes(texto.replace('\n', '\r\n').encode())
    assert clasificar_cambios([nombre], {nombre: huella}, tmp_path) == ([nombre], [])
    archivo.write_text('def decidir():\n    return "Cambio no autorizado"\n', encoding='utf-8')
    assert clasificar_cambios([nombre], {nombre: huella}, tmp_path) == ([], [nombre])


def test_no_admite_rutas_adicionales_ni_eliminacion_de_un_archivo(tmp_path):
    nombre = 'src/adapters/out/ai/predictor.py'
    archivo = tmp_path / nombre
    archivo.parent.mkdir(parents=True)
    archivo.write_text('modelo = "QA"\n', encoding='utf-8')
    assert clasificar_cambios([nombre], {}, tmp_path) == ([], [nombre])
    archivo.unlink()
    assert clasificar_cambios([nombre], {nombre: '0' * 64}, tmp_path) == ([], [nombre])
