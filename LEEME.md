# Despertar: mis entrenamientos organizados

App web personal (celular y computadora) con todos los entrenamientos del grupo, protegida con contraseña.

## Qué es cada cosa

| Carpeta / archivo | Qué contiene | ¿Se sube a internet? |
|---|---|---|
| `Despertar.xlsx` | Tu Excel, donde sigues pegando la info de Telegram | **No** |
| `fuente/contenido.js` | El texto original del Excel, sin cifrar (se genera solo) | **No** |
| `fuente/guia.js` | Resúmenes, categorías, «¿Qué hago si…?» y rutina (se edita a mano) | **No** |
| `docs/` | La app. `docs/datos/cifrado.js` es todo el contenido **cifrado** | Sí |
| `herramientas/` | Los dos scripts de abajo | Sí |

## Agregar un entrenamiento nuevo

1. En el Excel, crea la hoja `18. NOMBRE` y pega el texto.
2. Genera el texto original:
   ```
   python herramientas/generar_datos.py
   ```
3. (Opcional) En `fuente/guia.js` agrega su resumen y su número en una categoría.
4. Cifra todo con tu contraseña (siempre la misma):
   ```
   node herramientas/cifrar.mjs
   ```
5. Sube los cambios a GitHub:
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
