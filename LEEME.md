# Despertar: mis entrenamientos organizados

App web personal (celular y computadora) con todos los entrenamientos del grupo.
Publicada en https://santiagoof.github.io/despertar/ — **por ahora SIN contraseña** (cualquiera con el enlace puede leerla).

## Qué es cada cosa

| Carpeta / archivo | Qué contiene | ¿Se sube a internet? |
|---|---|---|
| `Despertar.xlsx` | Tu Excel, donde sigues pegando la info de Telegram | **No** |
| `docs/datos/contenido.js` | El texto original del Excel (se genera solo) | Sí |
| `docs/datos/guia.js` | Resúmenes, categorías, «¿Qué hago si…?» y rutina (se edita a mano) | Sí |
| `docs/` | La app | Sí |
| `herramientas/` | Los dos scripts de abajo | Sí |

## Agregar un entrenamiento nuevo

1. En el Excel, crea la hoja `18. NOMBRE` y pega el texto.
2. Genera el texto original:
   ```
   python herramientas/generar_datos.py
   ```
3. (Opcional) En `docs/datos/guia.js` agrega su resumen y su número en una categoría.
4. Sube los cambios a GitHub:
   ```
   git add -A
   git commit -m "Entrenamiento 18"
   git push
   ```

## Verla en tu computadora

```
python -m http.server 8765 --directory docs
```
Después abre http://localhost:8765

## Volver a poner la contraseña (cuando termines de desarrollar)

Pídeselo a Claude. Los pasos son: correr `node herramientas/cifrar.mjs` (tú escribes la clave),
hacer que `docs/index.html` cargue `datos/cifrado.js` en lugar de `contenido.js` y `guia.js`,
y sacar esos dos archivos de `docs/` para que no se suban. El historial de GitHub conservará
las versiones sin cifrar, así que convendría crear un repositorio nuevo en ese momento.
