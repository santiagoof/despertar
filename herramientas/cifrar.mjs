// Cifra el contenido (docs/datos/contenido.js + docs/datos/guia.js) con tu contraseña
// y escribe docs/datos/cifrado.js, que es lo único que se sube a internet.
//
// Uso (desde la carpeta del proyecto):
//     node herramientas/cifrar.mjs
// Te pedirá la contraseña (no se ve al escribirla). Usa SIEMPRE la misma.
//
// Cifrado: AES-GCM 256 con clave derivada por PBKDF2-SHA256 (600.000 vueltas).
// Sin la contraseña, el archivo no se puede leer.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { webcrypto as crypto } from "node:crypto";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const ITER = 600000;

function cargarDatos() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  for (const f of ["contenido.js", "guia.js"]) vm.runInContext(readFileSync(join(RAIZ, "docs", "datos", f), "utf8"), ctx);
  if (!ctx.window.CONTENIDO || !ctx.window.GUIA) throw new Error("No encontré CONTENIDO o GUIA en la carpeta docs/datos/");
  return { CONTENIDO: ctx.window.CONTENIDO, GUIA: ctx.window.GUIA };
}

function pedirClave(pregunta) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    stdout.write(pregunta);
    if (!stdin.isTTY) { // sin terminal interactiva: leer una línea
      let buf = "";
      stdin.setEncoding("utf8");
      stdin.on("data", (d) => { buf += d; if (buf.includes("\n")) { stdin.pause(); resolve(buf.split(/\r?\n/)[0]); } });
      return;
    }
    stdin.setRawMode(true); stdin.resume(); stdin.setEncoding("utf8");
    let clave = "";
    const alTeclear = (ch) => {
      if (ch === "\r" || ch === "\n" || ch === "\u0004") {
        stdin.setRawMode(false); stdin.pause(); stdin.off("data", alTeclear); stdout.write("\n"); resolve(clave);
      } else if (ch === "\u0003") { stdout.write("\n"); process.exit(1); }
      else if (ch === "\u0008" || ch === "\u007f") { if (clave.length) { clave = clave.slice(0, -1); stdout.write("\b \b"); } }
      else { clave += ch; stdout.write("•".repeat([...ch].length)); }
    };
    stdin.on("data", alTeclear);
  });
}

const b64 = (u8) => Buffer.from(u8).toString("base64");

async function main() {
  const datos = cargarDatos();
  let clave = process.env.DESPERTAR_CLAVE;
  if (!clave) {
    clave = await pedirClave("Contraseña para la app: ");
    const otra = await pedirClave("Repítela: ");
    if (clave !== otra) { console.error("✗ No coinciden. No se cambió nada."); process.exit(1); }
  }
  if (!clave || clave.length < 8) { console.error("✗ Usa al menos 8 caracteres. No se cambió nada."); process.exit(1); }

  const sal = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(clave.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
  const llave = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: sal, iterations: ITER, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const texto = new TextEncoder().encode(JSON.stringify(datos));
  const cifrado = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, llave, texto));

  const salida = { v: 1, iter: ITER, sal: b64(sal), iv: b64(iv), datos: b64(cifrado) };
  writeFileSync(join(RAIZ, "docs", "datos", "cifrado.js"),
    "// Contenido cifrado. Solo se puede leer con la contraseña.\nwindow.CIFRADO = " + JSON.stringify(salida) + ";\n");
  console.log(`✓ Listo: docs/datos/cifrado.js (${Math.round(cifrado.length / 1024)} KB cifrados)`);
}

main().catch((e) => { console.error("✗ " + e.message); process.exit(1); });
