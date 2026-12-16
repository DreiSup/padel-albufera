import type { AbstractIntlMessages } from "next-intl";
import { getMessages } from "next-intl/server";

/**
 * Namespaces que usan los componentes de cliente presentes en TODAS las
 * páginas (cabecera, CTA de conversión, capa de consentimiento).
 *
 * Antes el layout serializaba el fichero de mensajes entero en cada HTML
 * (~7–9 KB gzip de más por página). Si un componente de cliente nuevo usa
 * otro namespace, añádelo aquí (si sale en todas las páginas) o pásalo como
 * `extra` en la página que lo use: si falta, el build falla con
 * MISSING_MESSAGE al prerenderizar.
 */
const GLOBAL_CLIENT_NAMESPACES = ["common", "nav", "conversion", "consent"];

/**
 * Subconjunto de mensajes para un `NextIntlClientProvider`. `extra` admite
 * rutas con punto (`"contact.prep"`) para mandar solo una rama.
 */
export async function clientMessages(...extra: string[]): Promise<AbstractIntlMessages> {
  return pickMessages([...GLOBAL_CLIENT_NAMESPACES, ...extra]);
}

/**
 * Solo las ramas indicadas, para un provider anidado alrededor de un island
 * concreto (el formulario de contacto, el configurador). Un provider anidado
 * SUSTITUYE los mensajes del de fuera: incluye todo lo que use el island.
 */
export async function islandMessages(...paths: string[]): Promise<AbstractIntlMessages> {
  return pickMessages(paths);
}

async function pickMessages(paths: string[]): Promise<AbstractIntlMessages> {
  const all = await getMessages();
  const out: AbstractIntlMessages = {};
  for (const path of paths) {
    const keys = path.split(".");
    let src: unknown = all;
    let dst: AbstractIntlMessages = out;
    keys.forEach((k, i) => {
      src = (src as AbstractIntlMessages | undefined)?.[k];
      if (i === keys.length - 1) {
        if (src === undefined) throw new Error(`clientMessages: no existe "${path}"`);
        dst[k] = src as AbstractIntlMessages;
      } else {
        dst[k] = (dst[k] as AbstractIntlMessages | undefined) ?? {};
        dst = dst[k] as AbstractIntlMessages;
      }
    });
  }
  return out;
}
