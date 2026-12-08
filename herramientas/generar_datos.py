"""
Lee Despertar.xlsx y genera docs/datos/contenido.js con el texto ORIGINAL
de cada hoja, celda por celda, sin cambiar nada (es el respaldo).

Uso (desde la carpeta del proyecto):
    python herramientas/generar_datos.py

Cada vez que agregues una hoja nueva al Excel (ej. "18. NOMBRE"),
vuelve a correr este script y la app la mostrará sola.
"""
import json
import re
import sys
from datetime import datetime
from pathlib import Path

import openpyxl

RAIZ = Path(__file__).resolve().parent.parent
EXCEL = RAIZ / "Despertar.xlsx"
SALIDA = RAIZ / "docs" / "datos" / "contenido.js"


def texto_celda(c):
    v = c.value
    if v is None:
        return None
    if isinstance(v, datetime):
        # En el Excel se escribió p.ej. "4.1" y Excel lo guardó como fecha (formato d.m)
        if c.number_format == "d.m":
            return f"{v.day}.{v.month}"
        return v.strftime("%d/%m/%Y")
    if isinstance(v, float) and v.is_integer():
        return str(int(v))
    s = str(v)
    return s if s.strip() else None


def main():
    wb = openpyxl.load_workbook(EXCEL)
    hojas = []
    for ws in wb.worksheets:
        m = re.match(r"^\s*(\d+)\s*\.\s*(.*)$", ws.title)
        numero = int(m.group(1)) if m else None
        bloques = []
        for fila in ws.iter_rows():
            for c in fila:
                t = texto_celda(c)
                if t is not None:
                    bloques.append({"celda": c.coordinate, "fila": c.row,
                                    "col": c.column_letter, "texto": t})
        hojas.append({
            "hoja": ws.title,
            "numero": numero,
            "nombre": m.group(2).strip() if m else ws.title.strip(),
            "bloques": bloques,
        })

    SALIDA.parent.mkdir(parents=True, exist_ok=True)
    js = ("// GENERADO AUTOMÁTICAMENTE desde Despertar.xlsx con herramientas/generar_datos.py\n"
          "// No editar a mano: edita el Excel y vuelve a correr el script.\n"
          f"// Generado: {datetime.now():%Y-%m-%d %H:%M}\n"
          "window.CONTENIDO = " + json.dumps(hojas, ensure_ascii=False, indent=1) + ";\n")
    SALIDA.write_text(js, encoding="utf-8")
    total = sum(len(h["bloques"]) for h in hojas)
    print(f"OK: {len(hojas)} hojas, {total} bloques de texto -> {SALIDA}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
